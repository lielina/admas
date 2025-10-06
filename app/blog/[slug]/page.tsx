import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { getBlogPost, getAllBlogPosts } from "@/lib/blog-data"

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="container px-4 md:px-6 py-6">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/#blog">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </Button>
      </div>

      {/* Hero Section */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden bg-muted">
        <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="container px-4 md:px-6 -mt-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <div className="bg-card rounded-lg shadow-xl p-6 md:p-8 lg:p-12 mb-8">
            <Badge className="mb-4 bg-primary text-primary-foreground">{post.category}</Badge>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <div>
                  <div className="font-medium text-foreground">{post.author}</div>
                  <div className="text-xs">{post.authorRole}</div>
                </div>
              </div>
              <Separator orientation="vertical" className="h-8" />
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <Separator className="mb-6" />

            {/* Excerpt */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{post.excerpt}</p>
          </div>

          {/* Article Body */}
          <div className="bg-card rounded-lg shadow-lg p-6 md:p-8 lg:p-12 mb-8">
            <div
              className="prose prose-lg max-w-none
                prose-headings:font-bold prose-headings:tracking-tight
                prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:text-foreground
                prose-h3:text-xl prose-h3:md:text-2xl prose-h3:mt-6 prose-h3:mb-3 prose-h3:text-foreground
                prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
                prose-ul:my-4 prose-ul:text-muted-foreground
                prose-li:my-2
                prose-strong:text-foreground prose-strong:font-semibold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Share Section */}
          <div className="bg-muted/50 rounded-lg p-6 md:p-8 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg mb-1">Found this article helpful?</h3>
                <p className="text-sm text-muted-foreground">Share it with others who might benefit</p>
              </div>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-primary text-primary-foreground rounded-lg p-6 md:p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">Get Involved with AHYDA</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Join us in empowering Ethiopian youth through skills training, mental health support, and civic
              engagement.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/#get-involved">Volunteer</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/#get-involved">Donate</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/#contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Bottom Spacing */}
      <div className="h-16" />
    </div>
  )
}
