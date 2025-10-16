import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto max-w-7xl px-8 md:px-16 lg:px-24 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Description */}
          <div className="space-y-4 px-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wYqIbDoyvkGUq9zLgGe9bgy072zEzZ.png"
                alt="AHYDA Logo"
                width={60}
                height={60}
                className="h-12 w-auto"
              />
              <span className="text-lg font-bold text-foreground">AHYDA</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empowering youth to unlock their potential and actively contribute to sustainable development.
            </p>
            <div className="flex items-center gap-3">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="px-4">
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Our Programs
                </Link>
              </li>
              <li>
                <Link href="#impact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Impact & Stories
                </Link>
              </li>
              <li>
                <Link
                  href="#get-involved"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="px-4">
            <h3 className="font-semibold text-foreground mb-4">Programs</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Skills Development
                </Link>
              </li>
              <li>
                <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Economic Resilience
                </Link>
              </li>
              <li>
                <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Health & Wellbeing
                </Link>
              </li>
              <li>
                <Link href="#programs" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Civic Engagement
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="px-4">
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Bahir Dar, Amhara Region, Ethiopia</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                <Link href="mailto:info@ahyda.org" className="hover:text-primary transition-colors">
                  info@ahyda.org
                </Link>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                <span>+251-XXX-XXX-XXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} Admas Holistic Youth Development Association. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}