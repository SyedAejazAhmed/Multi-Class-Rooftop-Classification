import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Satellite, 
  Brain, 
  Target, 
  Zap,
  ArrowRight,
  CheckCircle,
  FileText
} from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-satellite.jpg';

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: "7 Advanced Models",
      description: "3 standard models (ResNet-50, VGG16, ViT) + 4 custom lightweight architectures"
    },
    {
      icon: Target,
      title: "High Accuracy",
      description: "Precise classification of Flat, Gable, and Hip rooftop types from satellite imagery"
    },
    {
      icon: Zap,
      title: "Explainable AI",
      description: "9 CAM methods including Grad-CAM, ScoreCAM, and TokenCAM for model interpretability"
    }
  ];

  const applications = [
    "Solar panel potential assessment",
    "Urban planning optimization", 
    "Disaster resilience analysis",
    "Smart city development"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            filter: 'brightness(0.3)'
          }}
        />
        <div className="absolute inset-0 bg-aerial-gradient opacity-40" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="animate-fade-in">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-research">
                <Satellite className="h-12 w-12 text-white animate-float" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Rooftop Classification
              <span className="block bg-sky-gradient bg-clip-text text-transparent">
                Using AI & XAI
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Bringing rooftop intelligence to urban skies through machine learning, 
              deep learning, and explainable AI techniques.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/models">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-lg">
                  Explore Models
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link to="/xai">
                <Button size="lg" variant="outline" className="border-white bg-white text-black hover:bg-sky-gradient hover:text-white">
                  View XAI Demo
                  <Brain className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse-subtle">
          <div className="w-1 h-8 bg-white/50 rounded-full" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">
              Advanced AI Research Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge machine learning models combined with explainable AI 
              for comprehensive rooftop analysis from satellite imagery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index}
                  className="group hover:shadow-research transition-all duration-300 hover:scale-105"
                >
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-gradient rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold mb-6">
                Real-World Applications
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our rooftop classification technology enables innovative solutions 
                for urban planning, renewable energy assessment, and smart city development.
              </p>
              
              <div className="space-y-4">
                {applications.map((app, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                    <span className="text-lg">{app}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/insights">
                  <Button size="lg" variant="outline" className="group">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <Card className="overflow-hidden shadow-research">
                <CardContent className="p-0">
                  <div className="bg-sky-gradient h-64 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Satellite className="h-16 w-16 mx-auto mb-4 animate-float" />
                      <h3 className="text-2xl font-semibold mb-2">Live Demo</h3>
                      <p className="text-white/80">
                        Interactive rooftop analysis
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Dive into our research platform and discover how AI is revolutionizing 
            rooftop analysis for smarter cities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/models">
              <Button size="lg" className="bg-sky-gradient hover:opacity-90">
                View Model Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <Link to="/about">
              <Button size="lg" variant="outline">
                Read Documentation
                <FileText className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;