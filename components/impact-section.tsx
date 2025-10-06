import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function ImpactSection() {
  return (
    <section id="impact" className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Real stories from the young people whose lives have been transformed through our programs.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">5,000</div>
              <p className="text-primary-foreground/90">
                Youth trained in vocational and entrepreneurial skills by 2029
              </p>
            </CardContent>
          </Card>
          <Card className="bg-secondary text-secondary-foreground border-0">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">1,000</div>
              <p className="text-secondary-foreground/90">Youth engaged in civic leadership programs</p>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
              <p className="text-primary-foreground/90">Partnerships with government, CSOs, and private sector</p>
            </CardContent>
          </Card>
        </div>

        {/* Success Story */}
        <Card className="max-w-4xl mx-auto border-2">
          <CardContent className="pt-8">
            <Quote className="h-10 w-10 text-primary mb-4" />
            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 text-balance">
              "Before joining AHYDA's vocational training, I was unemployed and struggling. Today, I run my own small
              tailoring business and even employ two other youth. AHYDA gave me the confidence and tools to change my
              life."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                Y
              </div>
              <div>
                <p className="font-semibold">A Youth Beneficiary</p>
                <p className="text-sm text-muted-foreground">Vocational Training Graduate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
