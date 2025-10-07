import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Clock, ArrowLeft, Download } from "lucide-react"
import Link from "next/link"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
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

      {/* Article */}
      <article className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <Badge variant="secondary" className="mb-4">
              Strategy
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Why Automate Your Lead Generation</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-12 pb-8 border-b border-border/40">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />5 min read
              </span>
              <span>•</span>
              <span>Jan 15, 2025</span>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                In today's fast-paced business environment, manual lead generation is no longer sustainable. Companies
                that automate their lead generation processes see an average 3.2x ROI and capture 87% more qualified
                leads than those relying on manual methods.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">The Problem with Manual Lead Generation</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Manual lead generation is time-consuming, inconsistent, and prone to human error. Your team spends hours
                responding to inquiries, following up with prospects, and managing spreadsheets—time that could be spent
                closing deals and building relationships.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">The Benefits of Automation</h2>
              <ul className="space-y-3 mb-6">
                <li className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">24/7 Lead Capture:</strong> Never miss a lead, even outside
                  business hours
                </li>
                <li className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Instant Response:</strong> Engage prospects within seconds, not
                  hours
                </li>
                <li className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Consistent Follow-ups:</strong> Automated sequences ensure no lead
                  falls through the cracks
                </li>
                <li className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Better Qualification:</strong> AI-powered chatbots qualify leads
                  before they reach your team
                </li>
              </ul>

              <h2 className="text-2xl font-bold mt-12 mb-4">Real Results from Real Businesses</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our clients have seen transformative results after implementing automation. A fitness studio increased
                their monthly leads from 10 to 150+ in just 60 days. A real estate agent doubled their closing rate with
                automated follow-ups. A healthcare practice saw a 40% increase in booking rates.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">Getting Started with Automation</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The key to successful automation is starting with the right foundation. You need a chatbot that
                understands your business, follow-up sequences that nurture prospects, and integrations that sync with
                your existing tools. That's where we come in.
              </p>
            </div>

            {/* Internal Links */}
            <div className="mt-16 pt-8 border-t border-border/40">
              <h3 className="text-xl font-bold mb-6">Ready to Automate Your Lead Generation?</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/pricing">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <h4 className="font-semibold mb-2">View Our Services</h4>
                    <p className="text-sm text-muted-foreground">
                      Explore our automation packages and find the right fit for your business.
                    </p>
                  </Card>
                </Link>
                <Link href="/contact">
                  <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                    <h4 className="font-semibold mb-2">Book a Strategy Call</h4>
                    <p className="text-sm text-muted-foreground">
                      Get a free consultation and custom automation plan for your business.
                    </p>
                  </Card>
                </Link>
              </div>
            </div>

            {/* Lead Magnet */}
            <div className="mt-12">
              <Card className="p-8 bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
                <div className="flex items-start gap-4">
                  <Download className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h4 className="text-lg font-bold mb-2">Download Our Free Checklist</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get the complete Lead Gen Automation Checklist to implement these strategies in your business.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-sm"
                      />
                      <Button size="sm">Download Free</Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </article>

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
    </div>
  )
}
