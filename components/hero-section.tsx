import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, Target, Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/30">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float-delayed"></div>

        {/* Sunrise rays pattern inspired by logo */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <g transform="translate(400, 200)">
              {[...Array(12)].map((_, i) => (
                <line
                  key={i}
                  x1="0"
                  y1="0"
                  x2="-300"
                  y2="0"
                  stroke="currentColor"
                  strokeWidth="2"
                  transform={`rotate(${i * 30})`}
                  className="text-primary"
                />
              ))}
            </g>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24 lg:py-32 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Empowering Youth Since 2025
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance animate-fade-in-up animation-delay-100">
              Empowering Youth, Building <span className="text-primary">Resilient Communities</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty animate-fade-in-up animation-delay-200">
              AHYDA is a youth-led civil society organization based in Bahir Dar, Ethiopia. We empower young people to
              unlock their potential and actively contribute to sustainable development through skills training,
              psychosocial support, civic engagement, and partnerships.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
              <Button size="lg" asChild className="text-base">
                <Link href="#get-involved">
                  Join Us <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <Link href="#programs">Explore Programs</Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border animate-fade-in-up animation-delay-400">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="h-5 w-5" />
                  <span className="text-2xl font-bold">5,000+</span>
                </div>
                <p className="text-sm text-muted-foreground">Youth Trained</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-secondary">
                  <Target className="h-5 w-5" />
                  <span className="text-2xl font-bold">50+</span>
                </div>
                <p className="text-sm text-muted-foreground">Partnerships</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Heart className="h-5 w-5" />
                  <span className="text-2xl font-bold">1,000+</span>
                </div>
                <p className="text-sm text-muted-foreground">Civic Leaders</p>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative animate-fade-in-up animation-delay-200">
            {/* Floating decorative elements */}
            <div className="absolute -top-8 -left-8 w-20 h-20 border-4 border-primary/30 rounded-full animate-spin-slow"></div>
            <div className="absolute top-1/4 -right-6 w-16 h-16 bg-secondary/20 rounded-lg rotate-12 animate-float"></div>
            <div className="absolute bottom-1/4 -left-6 w-12 h-12 bg-primary/20 rounded-full animate-float-delayed"></div>

            {/* Main image container */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 shadow-2xl">
              <img
                src="/ethiopian-youth-collaborating-in-community-develop.jpg"
                alt="Youth empowerment in action"
                className="object-cover w-full h-full animate-scale-in"
              />

              {/* Overlay gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>

              {/* Floating stat cards */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                <div className="flex-1 bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-lg animate-slide-up animation-delay-500">
                  <div className="text-2xl font-bold text-primary">5K+</div>
                  <div className="text-xs text-muted-foreground">Youth Trained</div>
                </div>
                <div className="flex-1 bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-lg animate-slide-up animation-delay-600">
                  <div className="text-2xl font-bold text-secondary">50+</div>
                  <div className="text-xs text-muted-foreground">Partners</div>
                </div>
              </div>
            </div>

            {/* Enhanced decorative elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse-slow"></div>
            <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-secondary/20 rounded-full blur-2xl animate-pulse-slow animation-delay-300"></div>

            {/* Accent shapes */}
            <div className="absolute top-1/2 -right-8 w-24 h-24 border-2 border-primary/20 rounded-full animate-spin-slow"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
