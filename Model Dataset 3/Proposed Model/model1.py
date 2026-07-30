import torch
import torch.nn as nn
import torch.nn.functional as F

class GhostModule(nn.Module):
    """
    Ghost Module: Uses cheap linear transformations to generate additional features
    while reducing parameters significantly.
    """
    def __init__(self, in_channels, out_channels, kernel_size=3, ratio=2):
        super(GhostModule, self).__init__()
        # Primary convolution
        self.primary_conv = nn.Sequential(
            nn.Conv2d(in_channels, out_channels // ratio, 
                     kernel_size=kernel_size, padding=kernel_size//2,
                     groups=1, bias=False),
            nn.BatchNorm2d(out_channels // ratio)
        )
        # Cheap linear transformations
        self.cheap_ops = nn.Sequential(
            nn.Conv2d(out_channels // ratio, out_channels // ratio,
                     kernel_size=kernel_size, padding=kernel_size//2,
                     groups=out_channels // ratio, bias=False),
            nn.BatchNorm2d(out_channels // ratio)
        )
    
    def forward(self, x):
        # Primary features
        primary = self.primary_conv(x)
        # Additional features through cheap operations
        cheap = self.cheap_ops(primary)
        # Concatenate features
        return torch.cat([primary, cheap], dim=1)

class EfficientBlock(nn.Module):
    """
    Efficient Block: Combines Ghost modules with channel attention
    for lightweight feature extraction.
    """
    def __init__(self, in_channels, out_channels, expansion_ratio=6):
        super(EfficientBlock, self).__init__()
        # Expansion layer
        self.expand = GhostModule(in_channels, in_channels * expansion_ratio)
        # Depthwise layer
        self.depthwise = GhostModule(in_channels * expansion_ratio, 
                                   in_channels * expansion_ratio)
        # Channel attention
        self.se = nn.Sequential(
            nn.AdaptiveAvgPool2d(1),
            nn.Conv2d(in_channels * expansion_ratio, 
                      in_channels * expansion_ratio // 16, 
                      kernel_size=1),
            nn.ReLU(inplace=True),
            nn.Conv2d(in_channels * expansion_ratio // 16, 
                      in_channels * expansion_ratio, 
                      kernel_size=1),
            nn.Sigmoid()
        )
        # Projection layer
        self.project = GhostModule(in_channels * expansion_ratio, out_channels)
    
    def forward(self, x):
        # Expansion
        x = self.expand(x)
        # Depthwise convolution
        x = self.depthwise(x)
        # Channel attention
        attention = self.se(x)
        x = x * attention
        # Projection
        x = self.project(x)
        return x

# class LightweightClassifier(nn.Module):
#     """
#     Lightweight 3-class image classifier using efficient blocks
#     and Ghost modules for minimal parameter usage.
#     """
#     def __init__(self, num_classes=3):
#         super(LightweightClassifier, self).__init__()
#         # Initial convolution
#         self.initial_conv = GhostModule(3, 32, kernel_size=3)
        
#         # Feature extraction blocks
#         self.blocks = nn.Sequential(
#             EfficientBlock(32, 64, expansion_ratio=4),
#             EfficientBlock(64, 128, expansion_ratio=4),
#             EfficientBlock(128, 256, expansion_ratio=6)
#         )
        
#         # Classification head
#         self.classifier = nn.Sequential(
#             nn.AdaptiveAvgPool2d(1),
#             nn.Flatten(),
#             nn.Linear(256, num_classes)
#         )
    
#     def forward(self, x):
#         # Initial convolution
#         x = self.initial_conv(x)
#         x = F.relu(x, inplace=True)
        
#         # Feature extraction
#         x = self.blocks(x)
        
#         # Classification
#         x = self.classifier(x)
#         return x


# class OptimizedLightweightClassifier(nn.Module):
#     def __init__(self, num_classes=3):
#         super(OptimizedLightweightClassifier, self).__init__()
        
#         # Reduced channel counts for RTX 3050
#         self.model = nn.Sequential(
#             GhostModule(3, 16, kernel_size=3),  # Reduced from 32
#             nn.ReLU(inplace=True),
#             EfficientBlock(16, 32, expansion_ratio=4),  # Reduced from 64
#             nn.ReLU(inplace=True),
#             EfficientBlock(32, 64, expansion_ratio=4),  # Reduced from 128
#             nn.ReLU(inplace=True),
#             nn.AdaptiveAvgPool2d(1),
#             nn.Flatten(),
#             nn.Linear(64, num_classes)
#         )
    
#     def forward(self, x):
#         return self.model(x)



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
    def __init__(self, num_classes=3):
        super(OptimizedLightweightClassifier, self).__init__()

        self.model = nn.Sequential(
            DepthwiseSeparableConv(3, 16),  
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
        print(f"Input shape: {x.shape}")  # Debugging input tensor
        for i, layer in enumerate(self.model):
            x = layer(x)
            print(f"Layer {i}: {layer.__class__.__name__} -> Output shape: {x.shape}")  # Debugging layer outputs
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