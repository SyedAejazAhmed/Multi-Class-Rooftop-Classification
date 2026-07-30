import torch
import torch.nn as nn

class DepthwiseSeparableConv(nn.Module):
    """Depthwise Separable Convolution: Reduces computation while maintaining feature extraction."""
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

class GhostModule(nn.Module):
    """Ghost Module: Uses Depthwise Separable Convolutions for efficient feature generation."""
    def __init__(self, in_channels, out_channels, kernel_size=3, ratio=2):
        super(GhostModule, self).__init__()
        # Primary feature extraction using Depthwise Separable Convolution
        self.primary_conv = DepthwiseSeparableConv(in_channels, out_channels // ratio, kernel_size)
        
        # Cheap linear transformations using Depthwise Separable Convolutions
        self.cheap_ops = DepthwiseSeparableConv(out_channels // ratio, out_channels // ratio, kernel_size)

    def forward(self, x):
        # Primary features
        primary = self.primary_conv(x)
        # Additional features through cheap operations
        cheap = self.cheap_ops(primary)
        # Concatenate features
        return torch.cat([primary, cheap], dim=1)

class OptimizedLightweightClassifier(nn.Module):
    """Optimized Classifier with GhostModule & Depthwise Separable Convolutions."""
    def __init__(self, num_classes=3):
        super(OptimizedLightweightClassifier, self).__init__()

        self.model = nn.Sequential(
            GhostModule(3, 16),  
            nn.ReLU(inplace=False),
            DepthwiseSeparableConv(16, 32),  
            nn.ReLU(inplace=False),
            DepthwiseSeparableConv(32, 64),  
            nn.ReLU(inplace=False),
            nn.AdaptiveAvgPool2d(1),
            nn.Flatten(),
            nn.Linear(64, num_classes)  
        )
    
    def forward(self, x):
        print(f"Input shape: {x.shape}")  
        for i, layer in enumerate(self.model):
            x = layer(x)
            print(f"Layer {i}: {layer.__class__.__name__} -> Output shape: {x.shape}")  
        return x

# Debugging a sample forward pass
if __name__ == "__main__":
    model = OptimizedLightweightClassifier(num_classes=3)
    sample_input = torch.randn(1, 3, 224, 224)
    output = model(sample_input)
    print(f"Final output shape: {output.shape}")

model= OptimizedLightweightClassifier(num_classes=3)