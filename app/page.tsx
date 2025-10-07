import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Calendar,
  MessageSquare,
  BarChart3,
  Clock,
  Star,
  Mail,
  Smartphone,
  Database,
  ChevronDown,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">AutomateLeadsGen</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#benefits"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Benefits
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </Link>
          </nav>
          <Button size="sm" asChild>
            <Link href="/booking">Book a Call</Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5">
              <Zap className="h-3 w-3 mr-1.5 inline" />
              AI-Powered Lead Generation
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
              Automate Lead Generation. <span className="text-primary">Grow on Autopilot.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
              We build AI chatbots and automations that capture leads, book appointments, and nurture prospects—so you
              can focus on closing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <Button size="lg" className="text-base px-8" asChild>
                <Link href="/booking">
                  Book a Free Strategy Call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 bg-transparent" asChild>
                <Link href="/booking?demo=1">See a Live Demo</Link>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Trusted by SMBs across healthcare, fitness, real estate, and SaaS.
            </p>
          </div>

          {/* Workflow Illustration */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
              <Card className="text-center p-6 bg-card/50 backdrop-blur">
                <MessageSquare className="h-8 w-8 mx-auto mb-3 text-primary" />
                <p className="text-sm font-medium">Capture Leads</p>
              </Card>
              <div className="hidden md:flex justify-center">
                <ArrowRight className="h-6 w-6 text-muted-foreground" />
              </div>
              <Card className="text-center p-6 bg-card/50 backdrop-blur">
                <Calendar className="h-8 w-8 mx-auto mb-3 text-accent" />
                <p className="text-sm font-medium">Book Meetings</p>
              </Card>
              <div className="hidden md:flex justify-center">
                <ArrowRight className="h-6 w-6 text-muted-foreground" />
              </div>
              <Card className="text-center p-6 bg-card/50 backdrop-blur col-span-2 md:col-span-1">
                <TrendingUp className="h-8 w-8 mx-auto mb-3 text-primary" />
                <p className="text-sm font-medium">Close Deals</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border/40 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Businesses Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">2.5M+</div>
              <div className="text-sm text-muted-foreground">Leads Generated</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">87%</div>
              <div className="text-sm text-muted-foreground">Response Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">3.2x</div>
              <div className="text-sm text-muted-foreground">ROI Average</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Benefits
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Everything you need to turn clicks into booked calls—without manual busywork.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Clock className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Save Time</h3>
              <p className="text-muted-foreground leading-relaxed">Automate repetitive tasks and follow-ups.</p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <TrendingUp className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Get More Leads</h3>
              <p className="text-muted-foreground leading-relaxed">Capture and qualify 24/7.</p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Calendar className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Book More Calls</h3>
              <p className="text-muted-foreground leading-relaxed">Instant scheduling sync with your calendar.</p>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <BarChart3 className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">See What Works</h3>
              <p className="text-muted-foreground leading-relaxed">Built-in analytics and CRM integration.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Process
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Get started in days, not months. Our proven process gets you up and running fast.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                01
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-semibold mb-2">Discovery Call</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We analyze your business, target audience, and goals to create a custom automation strategy.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                02
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-semibold mb-2">Custom Build (chatbot + automations)</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our team builds your AI chatbot, sets up automations, and integrates with your existing tools.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                03
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-semibold mb-2">Launch & Optimize</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We launch your system, monitor performance, and continuously optimize for better results.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                04
              </div>
              <div className="flex-1 pt-2">
                <h3 className="text-2xl font-semibold mb-2">Ongoing Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  As you grow, we provide continuous support and scale your automations to maximize ROI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Trusted by Growing Businesses</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Johnson",
                role: "Fitness Studio Owner",
                content:
                  "We went from 10 leads per month to 150+ in just 60 days. The chatbot handles everything while we focus on training clients.",
                rating: 5,
              },
              {
                name: "Michael Chen",
                role: "Real Estate Agent",
                content:
                  "The automated follow-ups are a game-changer. I never miss a hot lead, and my closing rate has doubled.",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                role: "Healthcare Practice Manager",
                content:
                  "Patient inquiries are answered instantly, and our booking rate increased by 40%. Best investment we made this year.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Complete Lead Generation System</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              All the tools you need to capture, nurture, and convert leads automatically.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <MessageSquare className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">AI Chatbot</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <Target className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">Lead Scoring</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <Calendar className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">Calendar Booking</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <Mail className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">Email Follow-ups</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <Smartphone className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">SMS Follow-ups</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50">
              <Database className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">CRM Sync</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-background/50 md:col-span-3">
              <BarChart3 className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-medium">Analytics Dashboard</span>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Industries We Serve
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Built for Service-Based Businesses</h2>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4">
            {["Dentists", "Gyms", "Realtors", "Coaches", "Local Services"].map((industry, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <p className="font-semibold">{industry}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser Section */}
      <section id="pricing" className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Transparent Pricing, Flexible Plans</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty mb-8">
              Starter, Pro, All-in-One—transparent pricing, flexible plans.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Plans Starting at $497/month</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Choose from Starter, Pro, or All-in-One packages. All plans include AI chatbot, lead capture, CRM
                integration, and ongoing support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/pricing">
                    View Pricing Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/booking">Book a Strategy Call</Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How fast can we launch?",
                answer:
                  "Most clients are up and running within 7-14 days. We handle the entire setup, from chatbot configuration to CRM integration, so you can start capturing leads quickly.",
              },
              {
                question: "Will it work with my CRM?",
                answer:
                  "Yes! We integrate with all major CRMs including HubSpot, Salesforce, Zoho, Pipedrive, and more. If you have a custom CRM, we can build a custom integration.",
              },
              {
                question: "Is my data secure?",
                answer:
                  "Absolutely. We use enterprise-grade encryption, comply with GDPR and CCPA regulations, and never share your data with third parties. Your data is stored securely and backed up regularly.",
              },
              {
                question: "What if I need changes after launch?",
                answer:
                  "All plans include 14-day post-launch support. After that, you can request changes anytime, and we'll implement them based on your plan tier. Pro and All-in-One plans include priority support.",
              },
              {
                question: "Do I need technical knowledge?",
                answer:
                  "Not at all! We handle all the technical setup and configuration. You'll get a simple dashboard to monitor performance, and we provide training on how to use your new system.",
              },
              {
                question: "Can I cancel anytime?",
                answer:
                  "Yes, all plans are month-to-month with no long-term contracts. You can cancel anytime with 30 days notice. We also offer a 14-day money-back guarantee if you're not satisfied.",
              },
              {
                question: "What makes you different from other automation services?",
                answer:
                  "We're not just a software provider—we're your automation partner. We build custom solutions tailored to your business, provide ongoing optimization, and offer dedicated support. Plus, we focus exclusively on lead generation, so we know what works.",
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-start gap-2">
                  <ChevronDown className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  {faq.question}
                </h3>
                <p className="text-muted-foreground leading-relaxed pl-7">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Ready to automate your lead flow?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Book a free strategy call and discover how we can help you capture more leads, book more meetings, and
              close more deals—all on autopilot.
            </p>
            <Button size="lg" className="text-base px-8" asChild>
              <Link href="/booking">
                Get Your Free Automation Plan
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">AutomateLeadsGen</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered lead generation and automation for growing businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#benefits" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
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
                  <Link href="#" className="hover:text-foreground transition-colors">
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
        <Button className="w-full" size="lg" asChild>
          <Link href="/booking">Book a Free Strategy Call</Link>
        </Button>
      </div>
    </div>
  )
}
