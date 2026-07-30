import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Network, 
  Layers, 
  Brain, 
  Eye,
  Download,
  ExternalLink,
  ArrowRight,
  Cpu,
  Target
} from 'lucide-react';

const Architecture = () => {
  const modelArchitectures = [
    {
      name: "ResNet-50",
      type: "Residual Network",
      layers: 50,
      parameters: "25.6M",
      features: ["Skip Connections", "Batch Normalization", "ReLU Activation"],
      description: "Deep residual learning framework that enables training of very deep networks through residual connections.",
      icon: Layers
    },
    {
      name: "VGG16",
      type: "Visual Geometry Group",
      layers: 16,
      parameters: "138.4M",
      features: ["3x3 Convolutions", "Max Pooling", "Dense Layers"],
      description: "Simple yet effective architecture using small 3x3 convolution filters throughout the network.",
      icon: Brain
    },
    {
      name: "Vision Transformer",
      type: "Transformer",
      layers: 12,
      parameters: "86.6M",
      features: ["Self-Attention", "Patch Embedding", "Positional Encoding"],
      description: "Applies transformer architecture to computer vision by treating image patches as sequences.",
      icon: Target
    }
  ];

  const customModels = [
    {
      name: "RoofNet-Lite",
      type: "Lightweight CNN",
      layers: 8,
      parameters: "2.1M",
      features: ["Depthwise Separable Conv", "Global Average Pooling", "Dropout"],
      description: "Custom lightweight architecture optimized for rooftop classification with minimal computational overhead."
    },
    {
      name: "EfficientRoof-V1",
      type: "EfficientNet-based",
      layers: 12,
      parameters: "5.3M",
      features: ["Compound Scaling", "Inverted Residuals", "Squeeze-and-Excitation"],
      description: "Balanced model achieving high accuracy while maintaining computational efficiency."
    }
  ];

  const xaiMethods = [
    {
      name: "Grad-CAM",
      category: "Gradient-based",
      description: "Uses gradients flowing into the final convolutional layer to highlight important regions",
      compatibility: ["CNN", "All models"]
    },
    {
      name: "Grad-CAM++",
      category: "Gradient-based",
      description: "Enhances Grad-CAM by better capturing the importance of each pixel with weighted gradients and higher-order derivatives.",
      compatibility: ["CNN", "All CNN models"]
    },
    {
      name: "Score-CAM",
      category: "Gradient-free",
      description: "Generates activation maps without gradients using forward pass scores",
      compatibility: ["CNN", "All CNN models"]
    },
    {
      name: "HiRes-CAM",
      category: "Gradient-free",
      description: "Improves localization by leveraging high-resolution activation maps, avoiding resolution loss from pooling.",
      compatibility: ["CNN", "All CNN models"]
    },

    {
      name: "Smooth-CAM",
      category: "Gradient-free",
      description: "Combines multiple activation maps with input perturbations to produce robust and noise-reduced visual explanations.",
      compatibility: ["CNN", "All CNN models"]
    },

    {
      name: "X-Grad-CAM",
      category: "Gradient-based",
      description: "Extends Grad-CAM to enhance cross-layer interpretability, combining features from multiple convolutional layers.",
      compatibility: ["CNN", "All CNN models"]
    },

    {
      name: "Attention Rollout",
      category: "Attention-based", 
      description: "Visualizes attention patterns in Vision Transformers by rolling out attention weights",
      compatibility: ["Transformer", "ViT only"]
    },

    {
      name: "Poly-CAM",
      category: "Gradient-free",
      description: "Integrates multiple activation maps with polynomial weighting, providing flexible and informative visual explanations.",
      compatibility: ["CNN", "All CNN models"]
    },

    {
      name: "Token-CAM",
      category: "Transformer-attention",
      description: "Uses attention-based scores to generate token-wise importance maps for interpreting transformer-based models.",
      compatibility: ["Transformer", "Vision Transformer (ViT)", "All transformer models"]
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-tech text-white rounded-2xl shadow-research">
              <Network className="h-12 w-12" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">
            Architecture Overview
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive view of our deep learning architectures and explainable AI integration
            for multi-class rooftop classification research.
          </p>
        </div>

        {/* Main Architecture Diagram */}
        <Card className="mb-12 shadow-research">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-3">
                <Network className="h-6 w-6" />
                <span>System Architecture</span>
              </span>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Diagram
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gradient-to-br from-background to-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
              <div className="text-center">
                <Network className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">Architecture Diagram</h3>
                <p className="text-muted-foreground">
                  rooftop classification architecture.png
                </p>
                <Badge className="mt-2 bg-tech">
                  High Resolution Available
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Model Architectures */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-sky-gradient rounded-lg">
              <Layers className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Standard Model Architectures</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {modelArchitectures.map((model, index) => {
              const Icon = model.icon;
              return (
                <Card key={model.name} className="group hover:shadow-research transition-all duration-300 animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-sky-gradient text-white rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{model.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{model.type}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{model.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Layers:</span>
                        <span className="font-medium ml-2">{model.layers}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Parameters:</span>
                        <span className="font-medium ml-2">{model.parameters}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Key Features:</h4>
                      <div className="flex flex-wrap gap-1">
                        {model.features.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Custom Models */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-tech text-white rounded-lg">
              <Cpu className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold">Custom Lightweight Models</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {customModels.map((model, index) => (
              <Card key={model.name} className="group hover:shadow-research transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${(index + 3) * 100}ms` }}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-tech text-white rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Cpu className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{model.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{model.type}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{model.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Layers:</span>
                      <span className="font-medium ml-2">{model.layers}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Parameters:</span>
                      <span className="font-medium ml-2">{model.parameters}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Key Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {model.features.map((feature) => (
                        <Badge key={feature} className="bg-tech text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* XAI Integration */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-purple-gradient rounded-lg">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Explainable AI Integration</h2>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="methods">XAI Methods</TabsTrigger>
              <TabsTrigger value="pipeline">Processing Pipeline</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-6">
              <Card className="shadow-research">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold">XAI Framework Integration</h3>
                    <p className="text-muted-foreground max-w-3xl mx-auto">
                      Our explainable AI framework integrates multiple visualization techniques to provide 
                      comprehensive insights into model decision-making processes for rooftop classification.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-8">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">9</div>
                        <div className="text-sm text-muted-foreground">XAI Methods</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">7</div>
                        <div className="text-sm text-muted-foreground">Model Types</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">3</div>
                        <div className="text-sm text-muted-foreground">Roof Classes</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="methods" className="mt-6">
              <div className="grid gap-4">
                {xaiMethods.map((method, index) => (
                  <Card key={method.name} className="shadow-research">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-lg font-semibold">{method.name}</h3>
                            <Badge variant="outline">{method.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                          <div className="flex space-x-2">
                            {method.compatibility.map((comp) => (
                              <Badge key={comp} className="bg-tech text-xs">
                                {comp}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Learn More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="pipeline" className="mt-6">
              <Card className="shadow-research">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-center">XAI Processing Pipeline</h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-sky-gradient rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white font-bold">1</span>
                        </div>
                        <h4 className="font-semibold">Input Image</h4>
                        <p className="text-xs text-muted-foreground">Satellite/Aerial</p>
                      </div>
                      
                      <ArrowRight className="text-muted-foreground" />
                      
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-tech text-white rounded-full flex items-center justify-center mx-auto">
                          <span className="font-bold">2</span>
                        </div>
                        <h4 className="font-semibold">Model Inference</h4>
                        <p className="text-xs text-muted-foreground">Classification</p>
                      </div>
                      
                      <ArrowRight className="text-muted-foreground" />
                      
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-purple-gradient rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white font-bold">3</span>
                        </div>
                        <h4 className="font-semibold">XAI Generation</h4>
                        <p className="text-xs text-muted-foreground">Heatmaps</p>
                      </div>
                      
                      <ArrowRight className="text-muted-foreground" />
                      
                      <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-green-gradient rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white font-bold">4</span>
                        </div>
                        <h4 className="font-semibold">Visualization</h4>
                        <p className="text-xs text-muted-foreground">Interactive</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Research Note */}
        <Card className="bg-aerial-gradient border-0 shadow-research">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Research & Development</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                This architecture is part of ongoing research in multi-class rooftop classification 
                using deep neural networks with GeoAI and explainable AI techniques.
              </p>
              <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                <Download className="h-4 w-4 mr-2" />
                Download Research Paper
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Architecture;