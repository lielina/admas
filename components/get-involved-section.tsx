"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { UserPlus, HandHeart, Handshake, DollarSign } from "lucide-react"

const opportunities = [
  {
    icon: UserPlus,
    title: "Become a Member",
    description: "Join a network of passionate young people shaping the future.",
    cta: "Join Now",
    href: "#contact",
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
  },
  {
    icon: HandHeart,
    title: "Volunteer With Us",
    description: "Share your skills, time, and energy to support youth-led change.",
    cta: "Start Volunteering",
    href: "#contact",
    gradient: "from-pink-400 via-rose-500 to-red-500",
  },
  {
    icon: Handshake,
    title: "Partner With Us",
    description: "Collaborate with us to amplify impact through joint programs and initiatives.",
    cta: "Become a Partner",
    href: "#contact",
    gradient: "from-purple-400 via-violet-500 to-indigo-500",
  },
  {
    icon: DollarSign,
    title: "Donate",
    description: "Your support directly transforms the lives of young people in Ethiopia.",
    cta: "Make a Donation",
    href: "#donate",
    gradient: "from-amber-400 via-orange-500 to-red-500",
  },
]

export function GetInvolvedSection() {
  return (
    <section
      id="get-involved"
      className="relative py-20 md:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 overflow-hidden"
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute inset-0 opacity-20 bg-gradient-to-br from-primary/20 via-transparent to-pink-300 blur-3xl"
        animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Get <span className="text-primary">Involved</span>
          </motion.h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            There are many ways you can support our mission and make a lasting difference in the lives of young people.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {opportunities.map((opportunity, index) => {
            const Icon = opportunity.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.4, type: "spring" }}
                className="group relative"
              >
                {/* Border shimmer */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${opportunity.gradient} rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500`}
                ></div>

                <Card className="relative flex flex-col border border-transparent bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-500 rounded-2xl overflow-hidden">
                  <CardHeader className="relative z-10">
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${opportunity.gradient} flex items-center justify-center mb-5 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">
                      {opportunity.title}
                    </CardTitle>
                    <CardDescription className="text-base text-gray-600 dark:text-gray-300">
                      {opportunity.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto">
                    <Button
                      asChild
                      className="w-full font-semibold transition-all duration-300 hover:scale-105 group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-purple-500"
                    >
                      <Link href={opportunity.href}>{opportunity.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
