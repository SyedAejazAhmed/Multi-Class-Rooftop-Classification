import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  Layers, 
  Zap, 
  TrendingUp,
  Eye,
  Cpu,
  BarChart3,
  Sparkles,
  Download,
  ExternalLink
} from 'lucide-react';

const Models = () => {
  const standardModels = [
    {
      name: "ResNet-50",
      type: "Standard",
      architecture: "Deep Residual Network",
      accuracy: 94.2,
      precision: 93.8,
      recall: 94.1,
      f1Score: 93.9,
      parameters: "25.6M",
      icon: Layers,
      description: "Industry-standard deep convolutional neural network with residual connections for robust feature learning."
    },
    {
      name: "VGG16", 
      type: "Standard",
      architecture: "Visual Geometry Group",
      accuracy: 91.7,
      precision: 91.2,
      recall: 91.5,
      f1Score: 91.3,
      parameters: "138.4M",
      icon: Brain,
      description: "Classical CNN architecture known for its simplicity and effectiveness in image classification tasks."
    },
    {
      name: "Vision Transformer",
      type: "Standard", 
      architecture: "Transformer-based",
      accuracy: 95.8,
      precision: 95.4,
      recall: 95.6,
      f1Score: 95.5,
      parameters: "86.6M",
      icon: Sparkles,
      description: "State-of-the-art transformer model adapted for computer vision with attention mechanisms."
    }
  ];

  const customModels = [
    {
      name: "RoofNet-Lite",
      type: "Custom",
      architecture: "Lightweight CNN",
      accuracy: 92.3,
      precision: 92.1,
      recall: 92.0,
      f1Score: 92.0,
      parameters: "2.1M",
      icon: Zap,
      description: "Optimized lightweight model designed specifically for rooftop classification with minimal computational overhead."
    },
    {
      name: "EfficientRoof-V1",
      type: "Custom",
      architecture: "EfficientNet-based",
      accuracy: 93.1,
      precision: 92.8,
      recall: 93.0,
      f1Score: 92.9,
      parameters: "5.3M",
      icon: Cpu,
      description: "Balanced model achieving high accuracy while maintaining computational efficiency for real-time applications."
    },
    {
      name: "MobileRoof",
      type: "Custom", 
      architecture: "MobileNet-inspired",
      accuracy: 89.7,
      precision: 89.2,
      recall: 89.5,
      f1Score: 89.3,
      parameters: "1.2M",
      icon: Zap,
      description: "Ultra-lightweight model optimized for mobile and edge deployment scenarios."
    },
    {
      name: "HybridRoof-Net",
      type: "Custom",
      architecture: "Hybrid CNN-Transformer",
      accuracy: 96.2,
      precision: 95.9,
      recall: 96.1,
      f1Score: 96.0,
      parameters: "12.4M",
      icon: Sparkles,
      description: "Novel hybrid architecture combining CNN feature extraction with transformer attention for superior performance."
    }
  ];

  const MetricCard = ({ label, value, max = 100 }: { label: string; value: number; max?: number }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}%</span>
      </div>
      <Progress value={value} max={max} className="h-2" />
    </div>
  );

  const ModelCard = ({ model, index }: { model: any; index: number }) => {
    const Icon = model.icon;
    const isCustom = model.type === "Custom";
    
    return (
      <Card className="group hover:shadow-research transition-all duration-300 hover:scale-[1.02] animate-fade-in" 
            style={{ animationDelay: `${index * 100}ms` }}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-xl ${isCustom ? 'bg-tech text-white' : 'bg-sky-gradient text-white'} group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">{model.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{model.architecture}</p>
              </div>
            </div>
            <Badge variant={isCustom ? "default" : "secondary"} className={isCustom ? "bg-tech" : ""}>
              {model.type}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {model.description}
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            <MetricCard label="Accuracy" value={model.accuracy} />
            <MetricCard label="Precision" value={model.precision} />
            <MetricCard label="Recall" value={model.recall} />
            <MetricCard label="F1-Score" value={model.f1Score} />
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm">
              <span className="text-muted-foreground">Parameters: </span>
              <span className="font-medium">{model.parameters}</span>
            </div>
            <Button size="sm" variant="outline" className="group/btn hover:bg-primary hover:text-primary-foreground">
              <Eye className="h-4 w-4 mr-2" />
              View Details
              <TrendingUp className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl font-bold mb-6">
            Model Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive collection of machine learning models for rooftop classification,
            featuring both industry-standard architectures and our custom lightweight solutions.
          </p>
        </div>

        {/* Standard Models Section */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-sky-gradient rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Standard Models</h2>
            <Badge variant="secondary" className="text-sm">
              3 Models
            </Badge>
          </div>
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {standardModels.map((model, index) => (
              <ModelCard key={model.name} model={model} index={index} />
            ))}
          </div>
        </section>

        {/* Custom Models Section */}
        <section>
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-tech text-white rounded-lg">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold">Custom Lightweight Models</h2>
            <Badge className="bg-tech text-sm">
              4 Models
            </Badge>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {customModels.map((model, index) => (
              <ModelCard key={model.name} model={model} index={index + 3} />
            ))}
          </div>
        </section>

        {/* Performance Comparison Charts */}
        <section className="mt-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-purple-gradient rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Performance Comparison</h2>
          </div>

          <Tabs defaultValue="training" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="training">Training Metrics</TabsTrigger>
              <TabsTrigger value="validation">Validation Metrics</TabsTrigger>
              <TabsTrigger value="testing">Testing Metrics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="training" className="mt-6">
              <Card className="shadow-research">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Model Training Comparison</CardTitle>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Chart
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gradient-to-br from-background to-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Training Metrics Chart</h3>
                      <p className="text-muted-foreground">model_training_comparison.png</p>
                      <Badge className="mt-2 bg-sky-gradient">
                        High Resolution Available
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="validation" className="mt-6">
              <Card className="shadow-research">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Model Validation Comparison</CardTitle>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Chart
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gradient-to-br from-background to-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Validation Metrics Chart</h3>
                      <p className="text-muted-foreground">model_validation_comparison.png</p>
                      <Badge className="mt-2 bg-tech">
                        Cross-Validation Results
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="testing" className="mt-6">
              <Card className="shadow-research">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Model Testing Comparison</CardTitle>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Chart
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gradient-to-br from-background to-muted rounded-lg border-2 border-dashed border-muted-foreground/25 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Testing Metrics Chart</h3>
                      <p className="text-muted-foreground">model_testing_comparison.png</p>
                      <Badge className="mt-2 bg-purple-gradient">
                        Final Performance Results
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Performance Summary */}
        <section className="mt-20">
          <Card className="bg-aerial-gradient border-0 shadow-research">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Performance Overview</h3>
                <p className="text-muted-foreground mb-6">
                  All models are trained on diverse satellite imagery datasets covering urban and suburban areas
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">96.2%</div>
                    <div className="text-sm text-muted-foreground">Highest Accuracy</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">7</div>
                    <div className="text-sm text-muted-foreground">Total Models</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">1.2M</div>
                    <div className="text-sm text-muted-foreground">Smallest Model</div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Detailed Analysis
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Models;