import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Users, 
  Award, 
  BookOpen,
  ExternalLink,
  Github,
  Mail,
  AlertTriangle,
  Target,
  Lightbulb,
  Database,
  Code,
  Download
} from 'lucide-react';

const About = () => {
  const researchTeam = [
    {
      name: "Research Team",
      role: "ML/DL Specialists",
      focus: "Model Development & XAI Implementation"
    },
    {
      name: "Data Science Team", 
      role: "Data Engineers",
      focus: "Satellite Imagery Processing & Analysis"
    },
    {
      name: "Domain Experts",
      role: "Urban Planning Consultants",
      focus: "Application Design & Validation"
    }
  ];

  const technicalSpecs = [
    {
      category: "Dataset",
      items: [
        "Remote sensing satellite imagery",
        "Urban and suburban rooftop samples",
        "Multi-resolution image datasets",
        "Balanced class distribution (Flat, Gable, Hip)"
      ],
      icon: Database
    },
    {
      category: "Models",
      items: [
        "3 Standard architectures (ResNet-50, VGG16, ViT)",
        "4 Custom lightweight models",
        "Transfer learning optimization",
        "Edge deployment compatibility"
      ],
      icon: Code
    },
    {
      category: "XAI Methods",
      items: [
        "Grad-CAM & Grad-CAM++",
        "Score-CAM & HiRes-CAM",
        "Attention mechanisms for ViT",
        "Comprehensive visualization suite"
      ],
      icon: Target
    }
  ];

  const publications = [
    {
      title: "Multi-Class Rooftop Classification Using Deep Neural Network Models with GeoAI and Explainable AI",
      venue: "INTERNATIONAL CONFERENCE ON CONTEMPORARY APPLIED MATHEMATICS AND STATISTICS: TRENDS, INNOVATIONS, AND APPLICATIONS (IC-CAMSTIA 2025)",
      year: "2025",
      status: "Under Review"
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-sky-gradient rounded-2xl shadow-research">
              <FileText className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">
            About This Research
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive documentation of our rooftop classification research project,
            methodology, and academic contributions to the field of explainable AI.
          </p>
        </div>

        {/* Project Overview */}
        <section className="mb-16">
          <Card className="shadow-research">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-6 w-6" />
                <span>Project Overview</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="prose max-w-none">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Research Objectives</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>Develop accurate ML/DL models for automated rooftop classification from satellite imagery</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>Implement comprehensive explainable AI techniques for model interpretability</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>Create lightweight models suitable for real-time edge deployment</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>Enable applications in solar planning, urban development, and disaster resilience</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Research Impact</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">7</div>
                      <div className="text-sm text-muted-foreground">AI Models</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">9</div>
                      <div className="text-sm text-muted-foreground">XAI Methods</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">96.2%</div>
                      <div className="text-sm text-muted-foreground">Best Accuracy</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">3</div>
                      <div className="text-sm text-muted-foreground">Roof Classes</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Technical Specifications */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center space-x-3">
            <div className="p-2 bg-tech rounded-lg">
              <Code className="h-6 w-6 text-white" />
            </div>
            <span>Technical Specifications</span>
          </h2>

          <div className="grid lg:grid-cols-3 gap-6">
            {technicalSpecs.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <Card key={index} className="shadow-research hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Icon className="h-5 w-5" />
                      <span>{spec.category}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {spec.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Research Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center space-x-3">
            <div className="p-2 bg-sky-gradient rounded-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <span>Research Team</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {researchTeam.map((member, index) => (
              <Card key={index} className="shadow-research text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-sky-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{member.name}</h3>
                  <Badge variant="secondary" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{member.focus}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Research Documents */}
        <section className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-2 bg-green-gradient rounded-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold">Research Documentation</h2>
          </div>

          <Card className="shadow-research">
            <CardContent className="p-8">
              <div className="text-center space-y-6">
                <h3 className="text-2xl font-bold">
                  Multi-Class Rooftop Classification Using Deep Neural Network Models with GeoAI and Explainable AI
                </h3>
                <p className="text-muted-foreground max-w-3xl mx-auto">
                  This research presents a comprehensive approach to rooftop classification using advanced 
                  deep learning techniques combined with explainable AI methods for transparent decision-making.
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="text-sm font-medium">Main Paper</p>
                    <p className="text-xs text-muted-foreground">Rooftop Classification.pdf</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm font-medium">Conference Template</p>
                    <p className="text-xs text-muted-foreground">conference-template.docx</p>
                  </div>
                  <div className="text-center p-4 bg-background rounded-lg border">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="text-sm font-medium">Full Document</p>
                    <p className="text-xs text-muted-foreground">Research Paper.docx</p>
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <Button className="bg-green-gradient hover:opacity-90">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    View DOCX
                  </Button>
                  <Button variant="outline">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Citation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Publications */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 flex items-center space-x-3">
            <div className="p-2 bg-green-500 rounded-lg">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <span>Publications & Research Output</span>
          </h2>

          <div className="space-y-4">
            {publications.map((pub, index) => (
              <Card key={index} className="shadow-research">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{pub.title}</h3>
                      <p className="text-muted-foreground mb-2">{pub.venue} • {pub.year}</p>
                    </div>
                    <Badge 
                      variant={pub.status === 'Under Review' ? 'default' : 'secondary'}
                      className="ml-4"
                    >
                      {pub.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Academic Notice */}
        <section className="mb-16">
          <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/50 dark:border-orange-800">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <AlertTriangle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-orange-800 dark:text-orange-200 mb-2">
                    Academic Research Notice
                  </h3>
                  <p className="text-orange-700 dark:text-orange-300 leading-relaxed">
                    This tool and research project are designed for academic and research purposes only. 
                    The models and methodologies presented here are part of ongoing research and should not be used 
                    for commercial applications without proper validation and additional testing. Results may vary 
                    based on geographic location, image quality, and other environmental factors.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact & Links */}
        <section>
          <Card className="bg-aerial-gradient border-0 shadow-research">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-6">Get Involved</h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Interested in our research? Connect with us to learn more about the project,
                access datasets, or explore collaboration opportunities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Contact Research Team</span>
                </Button>
                
                <Button variant="outline" className="flex items-center space-x-2">
                  <Github className="h-4 w-4" />
                  <span>View Code Repository</span>
                </Button>
                
                <Button variant="outline" className="flex items-center space-x-2">
                  <ExternalLink className="h-4 w-4" />
                  <span>Research Papers</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;