"use client"; 
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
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
  // Slider settings for react-slick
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
  };

  return (
    <section id="impact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="w-full max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Our <span className="text-primary">Impact</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Real stories from the young people whose lives have been transformed through our programs.
            </p>
          </div>

          {/* Impact Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 px-4 md:px-8 lg:px-24 py-8 md:py-12 lg:py-16">
            <Card className="bg-primary text-primary-foreground border-0 shadow-lg">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">5,000</div>
                <p className="text-primary-foreground/90 text-sm md:text-base">
                  Youth trained in vocational and entrepreneurial skills by 2029
                </p>
              </CardContent>
            </Card>
            <Card className="bg-secondary text-secondary-foreground border-0 shadow-lg">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">1,000</div>
                <p className="text-secondary-foreground/90 text-sm md:text-base">
                  Youth engaged in civic leadership programs
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary text-primary-foreground border-0 shadow-lg">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                <p className="text-primary-foreground/90 text-sm md:text-base">
                  Partnerships with government, CSOs, and private sector
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Success Stories Carousel */}
          <div className="max-w-4xl mx-auto">
            <Slider {...sliderSettings}>
              {successStories.map((story, index) => (
                <Card key={index} className="border-2 mx-4">
                  <CardContent className="pt-8 px-4 md:px-8">
                    <Quote className="h-10 w-10 text-primary mb-4" />
                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 text-balance">
                      {story.quote}
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                        {story.initial}
                      </div>
                      <div>
                        <p className="font-semibold">{story.name}</p>
                        <p className="text-sm text-muted-foreground">{story.title}</p>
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