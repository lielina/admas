import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, TrendingUp, Heart, Users, Building } from "lucide-react"

const programs = [
  {
    icon: GraduationCap,
    title: "Youth Empowerment & Skills Development",
    description:
      "We equip young people with life skills, vocational training, and entrepreneurship opportunities to access sustainable livelihoods.",
    color: "text-primary",
  },
  {
    icon: TrendingUp,
    title: "Economic & Social Resilience",
    description:
      "We strengthen income-generating opportunities, promote financial literacy, and expand access to safe and decent work.",
    color: "text-secondary",
  },
  {
    icon: Heart,
    title: "Health & Psychosocial Wellbeing",
    description:
      "We promote mental health, reproductive health, and holistic support systems that foster resilience and personal growth.",
    color: "text-primary",
  },
  {
    icon: Users,
    title: "Civic Engagement & Leadership",
    description: "We empower youth to actively participate in governance, peacebuilding, and community development.",
    color: "text-secondary",
  },
  {
    icon: Building,
    title: "Institutional Strengthening",
    description:
      "We enhance AHYDA's governance, resource mobilization, and sustainability to maximize long-term impact.",
    color: "text-primary",
  },
]

export function ProgramsSection() {
  return (
    <section id="programs" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-8 md:px-16 lg:px-24">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            We address the holistic needs of youth through comprehensive programs designed to create lasting impact and
            sustainable development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader className="px-8 pt-8">
                  <div
                    className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 ${program.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <CardDescription className="text-base leading-relaxed">{program.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}