import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { UserPlus, HandHeart, Handshake, DollarSign } from "lucide-react";

const opportunities = [
  {
    icon: UserPlus,
    title: "Become a Member",
    description:
      "Join a network of passionate young people shaping the future.",
    cta: "Join Now",
    href: "#contact",
  },
  {
    icon: HandHeart,
    title: "Volunteer With Us",
    description:
      "Share your skills, time, and energy to support youth-led change.",
    cta: "Start Volunteering",
    href: "#contact",
  },
  {
    icon: Handshake,
    title: "Partner With Us",
    description:
      "Collaborate with us to amplify impact through joint programs and initiatives.",
    cta: "Become a Partner",
    href: "#contact",
  },
  {
    icon: DollarSign,
    title: "Donate",
    description:
      "Your support directly transforms the lives of young people in Ethiopia.",
    cta: "Make a Donation",
    href: "#donate",
  },
];

export function GetInvolvedSection() {
  return (
    <section id="get-involved" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Get <span className="text-primary">Involved</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            There are many ways you can support our mission and make a
            difference in the lives of young people.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;
            return (
              <Card
                key={index}
                className="flex flex-col border-2 hover:border-primary/50 transition-colors"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {opportunity.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button asChild className="w-full">
                    <Link href={opportunity.href}>{opportunity.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
