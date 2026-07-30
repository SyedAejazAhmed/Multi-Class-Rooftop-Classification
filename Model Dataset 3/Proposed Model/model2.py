import torch
import torch.nn as nn
import torch.nn.functional as F
from torchvision import models



class DepthwiseSeparableConv(nn.Module):
    def __init__(self, in_channels, out_channels, kernel_size=3, stride=1, padding=1):
        super(DepthwiseSeparableConv, self).__init__()
        self.depthwise = nn.Conv2d(in_channels, in_channels, kernel_size, stride, padding, groups=in_channels, bias=False)
        self.pointwise = nn.Conv2d(in_channels, out_channels, 1, bias=False)
        self.bn = nn.BatchNorm2d(out_channels)
        self.relu = nn.ReLU(inplace=False)
        
    def forward(self, x):
        x = self.depthwise(x)
        x = self.pointwise(x)
        x = self.bn(x)
        x = self.relu(x)
        return x

class OptimizedLightweightClassifier(nn.Module):
    """Optimized Classifier with MobileNetV2 backbone & custom model."""
    def __init__(self, num_classes=3):
        super(OptimizedLightweightClassifier, self).__init__()
        
        # Load MobileNetV2 backbone
        mobilenet = models.mobilenet_v2(pretrained=True)
        self.backbone = mobilenet.features  # Extract features
        
        # Custom lightweight classifier
        self.model = nn.Sequential(
            DepthwiseSeparableConv(1280, 256),  # Adjusted input channels
            nn.ReLU(inplace=False),
            DepthwiseSeparableConv(256, 128),  
            nn.ReLU(inplace=False),
            DepthwiseSeparableConv(128, 64),  
            nn.ReLU(inplace=False),
            nn.AdaptiveAvgPool2d(1),
            nn.Flatten(),
            nn.Linear(64, num_classes)
        )

    def forward(self, x):
        x = self.backbone(x)  # Extract features using MobileNetV2
        print(f"Feature map shape: {x.shape}")  
        x = self.model(x)  # Apply the custom lightweight model
        return x

# # Debugging a sample forward pass
# if __name__ == "__main__":
#     model = OptimizedLightweightClassifier(num_classes=3)
#     sample_input = torch.randn(1, 3, 224, 224)
#     output = model(sample_input)
#     print(f"Final output shape: {output.shape}")


# Model initialization
model = OptimizedLightweightClassifier(num_classes=3)

# Print model architecture
print("Model Architecture:")
print(model)