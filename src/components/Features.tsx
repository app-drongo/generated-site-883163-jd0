// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-22T10:34:30.086Z
// Section: features
// Category: features
// Template ID: features-c001
// Page: Homepage
// Component: Features

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  BarChart3, 
  Palette,
  Code2,
  Headphones,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "AI-Powered Insights",
      description: "Uncover hidden trends and make data-driven decisions with our advanced analytics.",
      badge: "Analytics"
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Protect your business data with enterprise-grade security and compliance features.",
      badge: "Security"
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Seamless user experience across all devices and screen sizes.",
      badge: "Design"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serve customers worldwide with our high-performance global infrastructure.",
      badge: "Infrastructure"
    },
    {
      icon: BarChart3,
      title: "Customizable Dashboards",
      description: "Visualize and track key metrics that matter most to your business.",
      badge: "Customization"
    },
    {
      icon: Palette,
      title: "Branded Experience",
      description: "Fully customize the platform to match your brand identity and guidelines.",
      badge: "Branding"
    },
    {
      icon: Code2,
      title: "Developer-Friendly",
      description: "Powerful APIs, SDKs, and tools to extend the platform's capabilities.",
      badge: "Developer"
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "Get expert assistance whenever you need it, 24/7.",
      badge: "Support"
    },
    {
      icon: Lock,
      title: "Privacy-First",
      description: "Your data is yours. We never sell or share your information.",
      badge: "Privacy"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            CloudSync Analytics
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Unlock the Power of
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Data-Driven Insights
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Leverage our comprehensive suite of features to transform your business 
            with data-driven decision-making.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <p className="text-base leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to unlock the power of data-driven insights?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Start Free Trial
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View All Features
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}