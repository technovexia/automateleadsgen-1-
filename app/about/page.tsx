import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, Zap, Shield, Award, Users, TrendingUp, Target } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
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
            <Link href="/about" className="text-sm font-medium text-foreground">
              About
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
              About Us
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">We Help Businesses Grow on Autopilot</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Our mission is to make enterprise-level automation accessible to small and medium-sized businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-primary/30 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                </div>
              </div>
              <div>
                <Badge variant="secondary" className="mb-4">
                  Our Story
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet the Founder</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  After spending years building automation systems for Fortune 500 companies, I realized small
                  businesses were being left behind. They needed the same powerful tools but couldn't afford the
                  six-figure price tags. That's why I founded AutomateLeadsGen—to democratize automation and help SMBs
                  compete with enterprise-level efficiency.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">8+ Years in Marketing Automation</h3>
                      <p className="text-sm text-muted-foreground">
                        Built systems for companies across healthcare, SaaS, real estate, and professional services
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Expert in Modern Automation Stack</h3>
                      <p className="text-sm text-muted-foreground">
                        Specialized in AI chatbots, n8n, Make, Zapier, and CRM integrations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Serving 5+ Industries</h3>
                      <p className="text-sm text-muted-foreground">
                        Healthcare, fitness, real estate, coaching, and local services
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Trust Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              We're committed to delivering results and protecting your data.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">GDPR Compliant</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your data is encrypted, secure, and handled in full compliance with GDPR and CCPA regulations.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Certified Experts</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our team holds certifications in HubSpot, Salesforce, and leading automation platforms.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
              <p className="text-muted-foreground leading-relaxed">
                500+ businesses served with an average 3.2x ROI and 87% lead response rate.
              </p>
            </Card>
          </div>

          {/* As Seen On / Client Logos */}
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-sm font-semibold text-muted-foreground mb-8">TRUSTED BY BUSINESSES IN</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
              {["Healthcare", "Fitness", "Real Estate", "Coaching", "SaaS"].map((industry, index) => (
                <div key={index} className="text-center">
                  <div className="h-16 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Target className="h-6 w-6 text-muted-foreground" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{industry}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              These principles guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Transparency</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                No hidden fees, no surprises. We're upfront about pricing, timelines, and what you can expect.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Results-Driven</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We measure success by your ROI, not vanity metrics. Your growth is our priority.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Partnership</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We're not just a vendor—we're your automation partner, invested in your long-term success.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Innovation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We stay ahead of the curve, constantly testing new tools and strategies to keep you competitive.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Privacy Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 bg-accent/5 border-accent/20">
              <div className="flex items-start gap-4">
                <Shield className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Your Privacy Matters</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We take data privacy seriously. All client data is encrypted at rest and in transit, stored on
                    secure servers, and never shared with third parties. We're fully GDPR-compliant and follow industry
                    best practices for data protection.
                  </p>
                  <Link href="#" className="text-sm font-medium text-primary hover:underline">
                    Read our full Privacy Policy →
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Ready to Work Together?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Let's discuss how we can help you automate your lead generation and grow your business.
            </p>
            <Button size="lg" className="text-base px-8">
              Book Your Free Strategy Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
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
                  <Link href="#" className="hover:text-foreground transition-colors">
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
