"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Quote, Users, Award, Handshake } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import Slider with SSR disabled
const Slider = dynamic(() => import("react-slick"), { ssr: false });

// Import slick-carousel CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Sample success stories data
const successStories = [
  {
    quote:
      "Before joining AHYDA's vocational training, I was unemployed and struggling. Today, I run my own small tailoring business and even employ two other youth. AHYDA gave me the confidence and tools to change my life.",
    name: "A Youth Beneficiary",
    title: "Vocational Training Graduate",
    initial: "Y",
  },
  {
    quote:
      "AHYDA's leadership program helped me find my voice. Now, I'm leading community projects and inspiring others to take action.",
    name: "Jane Doe",
    title: "Civic Leadership Participant",
    initial: "J",
  },
  {
    quote:
      "Thanks to AHYDA's entrepreneurship training, I started a small tech startup that’s now supporting my family and creating jobs.",
    name: "John Smith",
    title: "Entrepreneurship Program Graduate",
    initial: "J",
  },
];

export function ImpactSection() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000,
    adaptiveHeight: true,
    className: "impact-carousel",
    ariaLabel: "Success stories carousel", // Accessibility
  };

  return (
    <section
      id="impact"
      className="py-16 sm:py-20 md:py-24 bg-background"
      aria-labelledby="impact-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="w-full max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2
              id="impact-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance"
            >
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-pretty">
              Real stories from the young people whose lives have been
              transformed through our programs.
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 mb-12 px-4 sm:px-6 md:px-8 lg:px-16 py-8 sm:py-10 md:py-12 lg:py-16">
            {[
              {
                icon: (
                  <Users className="h-8 w-8 md:h-10 md:w-10 mx-auto mb-4 text-primary-foreground/80" />
                ),
                stat: "5,000",
                description:
                  "Youth trained in vocational and entrepreneurial skills by 2029",
                bgClass: "bg-gradient-to-br from-primary to-primary/80",
                progress: 80, // Example progress percentage
              },
              {
                icon: (
                  <Award className="h-8 w-8 md:h-10 md:w-10 mx-auto mb-4 text-secondary-foreground/80" />
                ),
                stat: "1,000",
                description: "Youth engaged in civic leadership programs",
                bgClass: "bg-gradient-to-br from-secondary to-secondary/80",
                progress: 60,
              },
              {
                icon: (
                  <Handshake className="h-8 w-8 md:h-10 md:w-10 mx-auto mb-4 text-primary-foreground/80" />
                ),
                stat: "50+",
                description:
                  "Partnerships with government, CSOs, and private sector",
                bgClass: "bg-gradient-to-br from-primary to-primary/80",
                progress: 90,
              },
            ].map((item, index) => (
              <Card
                key={index}
                className={`border-0 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${item.bgClass} text-primary-foreground flex flex-col justify-center min-h-[220px] sm:min-h-[240px] md:min-h-[260px]`}
                aria-label={`Impact stat: ${item.description}`}
              >
                <CardContent className="p-6 sm:p-7 md:p-8 flex flex-col items-center justify-center text-center h-full">
                  {item.icon}
                  <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3">
                    {item.stat}
                  </div>
                  <p className="text-primary-foreground/90 text-sm sm:text-base md:text-lg leading-relaxed">
                    {item.description}
                  </p>
                  <div className="w-full mt-4">
                    <div className="h-2 bg-primary-foreground/20 rounded-full">
                      <div
                        className="h-full bg-primary-foreground rounded-full"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Success Stories Carousel */}
          <div className="max-w-4xl mx-auto">
            <Slider {...sliderSettings}>
              {successStories.map((story, index) => (
                <Card
                  key={index}
                  className="border-2 mx-4 bg-background/95 backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow duration-300"
                  aria-label={`Testimonial by ${story.name}`}
                >
                  <CardContent className="pt-8 px-4 sm:px-6 md:px-8">
                    <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-primary mb-4 mx-auto" />
                    <blockquote className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed mb-6 text-center text-balance">
                      {story.quote}
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                        {story.initial}
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-base sm:text-lg">
                          {story.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {story.title}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}
