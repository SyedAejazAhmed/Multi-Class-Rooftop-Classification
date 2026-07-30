import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from "@/hooks/use-toast";
import { 
  Brain, 
  Eye, 
  Layers, 
  Target,
  Upload,
  Play,
  Sparkles,
  Zap,
  BarChart3,
  Image as ImageIcon,
  Download,
  RefreshCw
} from 'lucide-react';

const XAI = () => {
  const [selectedMethod, setSelectedMethod] = useState('grad-cam');
  const [selectedModel, setSelectedModel] = useState('resnet50');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentHeatmap, setCurrentHeatmap] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const camMethods = [
    {
      id: 'grad-cam',
      name: 'Grad-CAM',
      description: 'Gradient-weighted Class Activation Mapping for visualizing important regions',
      icon: Target,
      color: 'bg-blue-500'
    },
    {
      id: 'grad-cam-plus',
      name: 'Grad-CAM++',
      description: 'Improved version with better localization for multiple objects',
      icon: Brain,
      color: 'bg-purple-500'
    },
    {
      id: 'score-cam',
      name: 'Score-CAM',
      description: 'Score-weighted visual explanations without gradients',
      icon: BarChart3,
      color: 'bg-green-500'
    },
    {
      id: 'hires-cam',
      name: 'HiRes-CAM',
      description: 'High-resolution class activation mapping',
      icon: Eye,
      color: 'bg-orange-500'
    },
    {
      id: 'smooth-cam',
      name: 'Smooth-CAM',
      description: 'Smoothed activation maps for cleaner visualizations',
      icon: Sparkles,
      color: 'bg-pink-500'
    },
    {
      id: 'xgrad-cam',
      name: 'XGrad-CAM',
      description: 'Extended Grad-CAM with improved axiom compliance',
      icon: Zap,
      color: 'bg-cyan-500'
    },
    {
      id: 'poly-cam',
      name: 'Poly-CAM',
      description: 'Polynomial-based class activation mapping',
      icon: Layers,
      color: 'bg-indigo-500'
    },
    {
      id: 'attention-rollout',
      name: 'Attention Rollout',
      description: 'Attention visualization for Vision Transformers',
      icon: Brain,
      color: 'bg-red-500'
    },
    {
      id: 'token-cam',
      name: 'Token-CAM',
      description: 'Token-based class activation for transformer models',
      icon: Target,
      color: 'bg-yellow-500'
    }
  ];

  const models = [
    { id: 'resnet50', name: 'ResNet-50', type: 'CNN' },
    { id: 'vgg16', name: 'VGG16', type: 'CNN' },
    { id: 'vit', name: 'Vision Transformer', type: 'Transformer' },
    { id: 'roofnet', name: 'RoofNet-Lite', type: 'Custom CNN' }
  ];

  const rooftopTypes = [
    { name: 'Flat Roof', confidence: 87.3, color: 'bg-blue-500' },
    { name: 'Gable Roof', confidence: 8.2, color: 'bg-green-500' },
    { name: 'Hip Roof', confidence: 4.5, color: 'bg-orange-500' }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        setCurrentHeatmap(null);
        toast({
          title: "Image uploaded successfully",
          description: "Click 'Generate Explanation' to analyze the image.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const fakeEvent = { target: { files: [file] } } as any;
        handleFileUpload(fakeEvent);
      }
    }
  };

  const generateExplanation = () => {
    if (!uploadedImage) {
      toast({
        title: "No image uploaded",
        description: "Please upload an image first.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    // Simulate processing time
    setTimeout(() => {
      // Generate mock heatmap path based on selected model and method
      const heatmapPath = `Model1/${selectedModel}/${selectedMethod}_heatmap.png`;
      setCurrentHeatmap(heatmapPath);
      setIsProcessing(false);
      toast({
        title: "Explanation generated",
        description: `${camMethods.find(m => m.id === selectedMethod)?.name} visualization ready.`,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-sky-gradient rounded-2xl shadow-research">
              <Brain className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">
            XAI Visualizer
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore explainable AI techniques to understand how our models make decisions.
            Visualize attention maps and class activation mappings for transparent AI.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Controls Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upload Section */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload Image</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div 
                  className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  {uploadedImage ? (
                    <div className="space-y-4">
                      <div className="w-32 h-32 mx-auto rounded-lg overflow-hidden border">
                        <img 
                          src={uploadedImage} 
                          alt="Uploaded" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-center space-x-2 text-green-600">
                        <ImageIcon className="h-4 w-4" />
                        <span className="text-sm font-medium">Image Ready</span>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedImage(null);
                          setCurrentHeatmap(null);
                        }}
                      >
                        Remove Image
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Satellite images (PNG, JPG up to 10MB)
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Model Selection */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle>Select Model</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {models.map((model) => (
                    <Button
                      key={model.id}
                      variant={selectedModel === model.id ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => setSelectedModel(model.id)}
                    >
                      <Layers className="h-4 w-4 mr-2" />
                      <span className="flex-1 text-left">{model.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {model.type}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* XAI Method Selection */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle>XAI Method</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={selectedMethod} onValueChange={setSelectedMethod}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="grad-cam">CAM</TabsTrigger>
                    <TabsTrigger value="attention">Attention</TabsTrigger>
                    <TabsTrigger value="advanced">Advanced</TabsTrigger>
                  </TabsList>
                  
                  <div className="mt-4 space-y-2">
                    {camMethods.slice(0, 3).map((method) => (
                      <Button
                        key={method.id}
                        variant={selectedMethod === method.id ? "default" : "outline"}
                        className="w-full justify-start text-sm"
                        onClick={() => setSelectedMethod(method.id)}
                      >
                        <div className={`w-3 h-3 rounded-full ${method.color} mr-2`} />
                        {method.name}
                      </Button>
                    ))}
                  </div>
                </Tabs>
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Button 
              size="lg" 
              className="w-full bg-sky-gradient hover:opacity-90"
              onClick={generateExplanation}
              disabled={!uploadedImage || isProcessing}
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 mr-2" />
                  Generate Explanation
                </>
              )}
            </Button>
          </div>

          {/* Visualization Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Visualization */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Visualization Results</span>
                  <Badge className="bg-sky-gradient">
                    {camMethods.find(m => m.id === selectedMethod)?.name || 'Grad-CAM'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Original Image */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">Original Image</h3>
                      {uploadedImage && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                    <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                      {uploadedImage ? (
                        <img 
                          src={uploadedImage} 
                          alt="Original satellite image" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center text-muted-foreground">
                          <Eye className="h-12 w-12 mx-auto mb-2" />
                          <p>Upload an image to begin</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Heatmap Overlay */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">
                        {camMethods.find(m => m.id === selectedMethod)?.name} Heatmap
                      </h3>
                      {currentHeatmap && (
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      )}
                    </div>
                    <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                      {currentHeatmap ? (
                        <div className="relative w-full h-full">
                          <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-yellow-500/20 to-blue-500/20 rounded-lg" />
                          <div className="absolute inset-4 border-2 border-primary/30 rounded-lg" />
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                            <Target className="h-8 w-8 mx-auto text-primary mb-2" />
                            <p className="text-sm font-medium">Generated Heatmap</p>
                            <p className="text-xs text-muted-foreground">{currentHeatmap}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center text-muted-foreground">
                          <Target className="h-12 w-12 mx-auto mb-2" />
                          <p>Heatmap will appear here</p>
                          <p className="text-xs mt-1">Upload image and generate explanation</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Predictions */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle>Classification Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rooftopTypes.map((type, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded ${type.color}`} />
                      <span className="flex-1 font-medium">{type.name}</span>
                      <span className="font-bold">{type.confidence}%</span>
                      <div className="w-24 bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${type.color}`}
                          style={{ width: `${type.confidence}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* XAI Methods Grid */}
            <Card className="shadow-research">
              <CardHeader>
                <CardTitle>Available XAI Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {camMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <Button
                        key={method.id}
                        variant={selectedMethod === method.id ? "default" : "outline"}
                        className="h-auto p-4 flex-col space-y-2"
                        onClick={() => setSelectedMethod(method.id)}
                      >
                        <div className={`p-2 rounded-lg ${selectedMethod === method.id ? 'bg-white/20' : method.color}`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xs text-center">{method.name}</span>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Method Description */}
        <Card className="mt-8 bg-aerial-gradient border-0 shadow-research">
          <CardContent className="p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">
                {camMethods.find(m => m.id === selectedMethod)?.name || 'Grad-CAM'}
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {camMethods.find(m => m.id === selectedMethod)?.description || 
                 'Gradient-weighted Class Activation Mapping for visualizing important regions'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default XAI;