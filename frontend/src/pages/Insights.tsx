import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Sun, 
  Building, 
  Shield, 
  TrendingUp,
  BarChart3,
  MapPin,
  Zap,
  TreePine,
  Home,
  Target
} from 'lucide-react';

const Insights = () => {
  const solarPotential = [
    {
      roofType: 'Flat Roof',
      suitability: 95,
      installationEase: 90,
      energyOutput: 88,
      icon: Building,
      description: 'Optimal for solar installations with maximum panel coverage and easy maintenance access.',
      benefits: ['Maximum panel density', 'Easy installation', 'Optimal angle adjustment', 'Low maintenance cost']
    },
    {
      roofType: 'Gable Roof',
      suitability: 78,
      installationEase: 75,
      energyOutput: 82,
      icon: Home,
      description: 'Good solar potential with proper orientation, suitable for residential applications.',
      benefits: ['South-facing optimization', 'Natural drainage', 'Architectural integration', 'Cost-effective']
    },
    {
      roofType: 'Hip Roof',
      suitability: 65,
      installationEase: 60,
      energyOutput: 68,
      icon: Shield,
      description: 'Moderate solar potential, requires careful planning for optimal panel placement.',
      benefits: ['Wind resistance', 'Multiple orientations', 'Aesthetic appeal', 'Structural stability']
    }
  ];

  const useCases = [
    {
      title: 'Solar Panel Assessment',
      description: 'Automated evaluation of rooftop suitability for solar panel installations',
      impact: 'Up to 40% faster assessment',
      icon: Sun,
      color: 'bg-yellow-500',
      applications: ['Residential solar planning', 'Commercial installations', 'Grid capacity planning']
    },
    {
      title: 'Urban Planning',
      description: 'Comprehensive analysis for smart city development and zoning optimization',
      impact: '60% improved planning efficiency',
      icon: Building,
      color: 'bg-blue-500',
      applications: ['Zoning optimization', 'Infrastructure planning', 'Development assessment']
    },
    {
      title: 'Disaster Resilience',
      description: 'Risk assessment and emergency response planning based on roof structures',
      impact: '35% better risk prediction',
      icon: Shield,
      color: 'bg-green-500',
      applications: ['Emergency planning', 'Risk assessment', 'Insurance evaluation']
    },
    {
      title: 'Environmental Impact',
      description: 'Carbon footprint analysis and sustainability metrics for urban areas',
      impact: '25% carbon reduction potential',
      icon: TreePine,
      color: 'bg-emerald-500',
      applications: ['Carbon tracking', 'Sustainability planning', 'Green building certification']
    }
  ];

  const cityStats = [
    { label: 'Buildings Analyzed', value: '2.3M+', icon: Building },
    { label: 'Solar Potential Identified', value: '480 MW', icon: Sun },
    { label: 'Cities Covered', value: '15', icon: MapPin },
    { label: 'CO₂ Reduction Potential', value: '125K tons', icon: TreePine }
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

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-sky-gradient rounded-2xl shadow-research">
              <TrendingUp className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">
            Use Case Insights
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover how rooftop classification technology is transforming solar energy assessment,
            urban planning, and disaster resilience across smart cities worldwide.
          </p>
        </div>

        {/* Solar Potential Analysis */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-yellow-500 rounded-lg">
              <Sun className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Solar Panel Suitability by Roof Type</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {solarPotential.map((roof, index) => {
              const Icon = roof.icon;
              return (
                <Card key={index} className="group hover:shadow-research transition-all duration-300 hover:scale-[1.02] animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}>
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-sky-gradient rounded-xl text-white group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{roof.roofType}</CardTitle>
                        <Badge className="bg-yellow-500 mt-1">
                          {roof.suitability}% Suitable
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {roof.description}
                    </p>
                    
                    <div className="space-y-4">
                      <MetricCard label="Solar Suitability" value={roof.suitability} />
                      <MetricCard label="Installation Ease" value={roof.installationEase} />
                      <MetricCard label="Energy Output" value={roof.energyOutput} />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Benefits:</h4>
                      <ul className="space-y-1">
                        {roof.benefits.map((benefit, i) => (
                          <li key={i} className="text-xs text-muted-foreground flex items-center">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Use Cases Grid */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-tech rounded-lg">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Real-World Applications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <Card key={index} className="group hover:shadow-research transition-all duration-300 hover:scale-[1.02] animate-fade-in"
                      style={{ animationDelay: `${index * 150}ms` }}>
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 ${useCase.color} rounded-xl text-white group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl">{useCase.title}</CardTitle>
                        <Badge className="bg-green-500 mt-2">
                          {useCase.impact}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {useCase.description}
                    </p>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Applications:</h4>
                      <div className="flex flex-wrap gap-2">
                        {useCase.applications.map((app, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {app}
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

        {/* Impact Statistics */}
        <section className="mb-20">
          <Card className="bg-aerial-gradient border-0 shadow-research">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-4">Global Impact Statistics</h3>
                <p className="text-muted-foreground">
                  Real-world impact of rooftop classification technology across various applications
                </p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                {cityStats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-gradient rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Live Simulation Mockup */}
        <section>
          <Card className="shadow-research overflow-hidden">
            <CardHeader className="bg-sky-gradient text-white">
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-6 w-6" />
                <span>Real-Time Analysis Dashboard</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className="text-xl font-semibold">Live City Analysis</h4>
                  <p className="text-muted-foreground">
                    Monitor real-time rooftop classification and solar potential assessment 
                    across urban areas with our integrated satellite feed analysis.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Processing Speed</span>
                      <Badge className="bg-green-500">Real-time</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Accuracy Rate</span>
                      <Badge className="bg-blue-500">96.2%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Coverage Area</span>
                      <Badge className="bg-purple-500">1,000 km²</Badge>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-sky-gradient hover:opacity-90">
                    <Zap className="h-4 w-4 mr-2" />
                    Launch Demo
                  </Button>
                </div>
                
                <div className="bg-muted rounded-lg p-6 flex items-center justify-center min-h-[300px]">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-16 w-16 mx-auto mb-4" />
                    <p className="text-lg font-medium">Interactive Map View</p>
                    <p className="text-sm">Real-time satellite analysis visualization</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Insights;