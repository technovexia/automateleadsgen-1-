import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Zap, Clock, Download } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    slug: "why-automate-lead-generation",
    title: "Why Automate Your Lead Generation",
    excerpt:
      "Discover how automation can transform your lead generation process, save time, and increase conversions by up to 3x.",
    category: "Strategy",
    readTime: "5 min read",
    date: "Jan 15, 2025",
  },
  {
    slug: "best-lead-capture-tools-2025",
    title: "Best Lead Capture Tools for SMBs (2025)",
    excerpt: "A comprehensive comparison of the top lead capture tools for small and medium-sized businesses in 2025.",
    category: "Tools",
    readTime: "8 min read",
    date: "Jan 12, 2025",
  },
  {
    slug: "ai-chatbots-vs-live-chat",
    title: "AI Chatbots vs. Live Chat: What Converts Better?",
    excerpt:
      "We analyzed 10,000+ conversations to find out which approach drives more conversions. The results might surprise you.",
    category: "Research",
    readTime: "6 min read",
    date: "Jan 10, 2025",
  },
  {
    slug: "automated-follow-ups-double-show-rates",
    title: "How Automated Follow-Ups Double Show-Up Rates",
    excerpt: "Learn the exact follow-up sequences that help our clients achieve 87% show-up rates for booked calls.",
    category: "Strategy",
    readTime: "7 min read",
    date: "Jan 8, 2025",
  },
  {
    slug: "zapier-vs-make-vs-n8n",
    title: "Zapier vs. Make vs. n8n: Which Should You Use?",
    excerpt:
      "An honest comparison of the three leading automation platforms, including pricing, features, and use cases.",
    category: "Tools",
    readTime: "10 min read",
    date: "Jan 5, 2025",
  },
  {
    slug: "anatomy-high-converting-booking-flow",
    title: "The Anatomy of a High-Converting Booking Flow",
    excerpt:
      "Break down the exact elements that make a booking flow convert at 40%+ and how to implement them in your business.",
    category: "Conversion",
    readTime: "9 min read",
    date: "Jan 3, 2025",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">AutomateLeadsGen</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#benefits"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Benefits
            </Link>
            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </Link>
            <Link href="/blog" className="text-sm font-medium text-foreground">
              Blog
            </Link>
          </nav>
          <Button size="sm">Book a Call</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Blog & Resources
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Learn How to Automate Your Lead Generation
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Actionable guides, tools comparisons, and proven strategies to help you capture more leads and close more
              deals.
            </p>
          </div>

          {/* Lead Magnet */}
          <div className="max-w-3xl mx-auto mb-20">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0 w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                  <Download className="h-10 w-10 text-primary" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-2">Free Download: Lead Gen Automation Checklist</h3>
                  <p className="text-muted-foreground mb-4">
                    Get our 1-page checklist with everything you need to automate your lead generation process.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                    <Button>
                      Download Free Checklist
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post, index) => (
              <Link key={index} href={`/blog/${post.slug}`}>
                <Card className="h-full p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <Badge variant="secondary" className="mb-4">
                    {post.category}
                  </Badge>
                  <h3 className="text-xl font-bold mb-3 text-balance">{post.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/40">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                    <span>{post.date}</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Ready to Automate Your Lead Flow?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Stop reading and start doing. Book a free strategy call to see how we can help you implement these
              strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base px-8">
                Book Your Free Strategy Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
                View Our Services
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">AutomateLeadsGen</span>
              </Link>
              <p className="text-sm text-muted-foreground">
                AI-powered lead generation and automation for growing businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/#benefits" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Case Studies
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            © 2025 AutomateLeadsGen. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-background/95 backdrop-blur border-t border-border/40 z-40">
        <Button className="w-full" size="lg">
          Book a Free Strategy Call
        </Button>
      </div>
    </div>
  )
}
