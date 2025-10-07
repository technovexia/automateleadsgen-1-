import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight, Zap, Clock, Wrench, Users, Plus } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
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
            <Link href="/pricing" className="text-sm font-medium text-foreground">
              Pricing
            </Link>
            <Link
              href="/#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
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
              Pricing
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Simple, Transparent Pricing</h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Choose the plan that fits your business. All plans include our core automation features and 14-day
              post-launch support.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Starter Plan */}
            <Card className="p-8 relative">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Starter</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">$497</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Perfect for small businesses getting started with automation
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    What's Included
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground pl-7">
                    <li>Lead capture chatbot (1 website)</li>
                    <li>Basic follow-up sequences (email)</li>
                    <li>Up to 500 conversations/month</li>
                    <li>Basic CRM integration</li>
                    <li>Analytics dashboard</li>
                    <li>Email support</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    Time to Launch
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">7-10 business days</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Wrench className="h-4 w-4 text-primary" />
                    Tech Stack
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">Chatbase, MailerLite, Zapier</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    What We Need From You
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">Website access, brand guidelines, FAQ content</p>
                </div>
              </div>

              <Button className="w-full mb-4">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="pt-4 border-t border-border/40">
                <p className="text-xs font-semibold mb-2 flex items-center gap-1">
                  <Plus className="h-3 w-3" />
                  Available Add-ons
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• SMS follow-ups (+$97/mo)</li>
                  <li>• Additional website (+$147/mo)</li>
                  <li>• Priority support (+$97/mo)</li>
                </ul>
              </div>
            </Card>

            {/* Pro Plan */}
            <Card className="p-8 relative border-primary shadow-lg">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">$997</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">For businesses ready to scale with advanced automation</p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    What's Included
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground pl-7">
                    <li>Lead capture chatbot (3 websites)</li>
                    <li>Multi-step follow-ups (email + SMS)</li>
                    <li>Calendar booking integration</li>
                    <li>Advanced CRM sync (HubSpot, Salesforce, etc.)</li>
                    <li>Up to 2,000 conversations/month</li>
                    <li>Lead scoring & segmentation</li>
                    <li>Priority support</li>
                    <li>Monthly optimization calls</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    Time to Launch
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">10-14 business days</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Wrench className="h-4 w-4 text-primary" />
                    Tech Stack
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">ManyChat, Calendly, Make.com, Twilio, your CRM</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    What We Need From You
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">
                    Website access, CRM credentials, calendar access, brand assets
                  </p>
                </div>
              </div>

              <Button className="w-full mb-4">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="pt-4 border-t border-border/40">
                <p className="text-xs font-semibold mb-2 flex items-center gap-1">
                  <Plus className="h-3 w-3" />
                  Available Add-ons
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• A/B testing (+$197/mo)</li>
                  <li>• Additional websites (+$97/mo each)</li>
                  <li>• Custom integrations (quote)</li>
                </ul>
              </div>
            </Card>

            {/* All-in-One Plan */}
            <Card className="p-8 relative">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">All-in-One</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">$1,997</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">Complete system for enterprises with custom needs</p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    What's Included
                  </h4>
                  <ul className="space-y-2 text-sm text-muted-foreground pl-7">
                    <li>Unlimited chatbots & websites</li>
                    <li>Full automation system (email, SMS, voice)</li>
                    <li>Advanced analytics dashboard</li>
                    <li>A/B tested sequences</li>
                    <li>Unlimited conversations</li>
                    <li>White-label options</li>
                    <li>Dedicated account manager</li>
                    <li>Weekly strategy calls</li>
                    <li>Custom integrations included</li>
                    <li>SLA guarantee</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    Time to Launch
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">14-21 business days</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Wrench className="h-4 w-4 text-primary" />
                    Tech Stack
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">
                    Custom stack based on your needs (n8n, Make, Zapier, etc.)
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    What We Need From You
                  </h4>
                  <p className="text-sm text-muted-foreground pl-6">
                    Full system access, stakeholder availability, detailed requirements
                  </p>
                </div>
              </div>

              <Button className="w-full mb-4">
                Contact Sales
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="pt-4 border-t border-border/40">
                <p className="text-xs font-semibold mb-2">Everything is customizable</p>
                <p className="text-xs text-muted-foreground">We'll build exactly what you need with no limitations.</p>
              </div>
            </Card>
          </div>

          {/* Risk Reversal */}
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 text-center bg-accent/5 border-accent/20">
              <h3 className="text-xl font-bold mb-3">Risk-Free Guarantee</h3>
              <p className="text-muted-foreground leading-relaxed">
                All plans include 14-day post-launch support. If you're not satisfied within the first 14 days, we'll
                make it right or refund your first month—no questions asked.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Compare Plans</h2>
            <p className="text-muted-foreground">See what's included in each package</p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">Starter</th>
                  <th className="text-center py-4 px-4 font-semibold">Pro</th>
                  <th className="text-center py-4 px-4 font-semibold">All-in-One</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "AI Chatbot", starter: "1 website", pro: "3 websites", allinone: "Unlimited" },
                  { feature: "Conversations/month", starter: "500", pro: "2,000", allinone: "Unlimited" },
                  { feature: "Email Follow-ups", starter: true, pro: true, allinone: true },
                  { feature: "SMS Follow-ups", starter: false, pro: true, allinone: true },
                  { feature: "Calendar Booking", starter: false, pro: true, allinone: true },
                  { feature: "CRM Integration", starter: "Basic", pro: "Advanced", allinone: "Custom" },
                  { feature: "Lead Scoring", starter: false, pro: true, allinone: true },
                  { feature: "A/B Testing", starter: false, pro: "Add-on", allinone: true },
                  { feature: "Analytics Dashboard", starter: true, pro: true, allinone: "Advanced" },
                  { feature: "Support", starter: "Email", pro: "Priority", allinone: "Dedicated Manager" },
                  { feature: "Strategy Calls", starter: false, pro: "Monthly", allinone: "Weekly" },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-border/40">
                    <td className="py-4 px-4 text-sm">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-sm">
                      {typeof row.starter === "boolean" ? (
                        row.starter ? (
                          <Check className="h-5 w-5 text-primary mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        row.starter
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-sm">
                      {typeof row.pro === "boolean" ? (
                        row.pro ? (
                          <Check className="h-5 w-5 text-primary mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        row.pro
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-sm">
                      {typeof row.allinone === "boolean" ? (
                        row.allinone ? (
                          <Check className="h-5 w-5 text-primary mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )
                      ) : (
                        row.allinone
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <Card className="p-12 md:p-16 text-center bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Not sure which plan is right for you?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Book a free 15-minute strategy call and we'll help you choose the perfect plan for your business goals.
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
        <Button className="w-full" size="lg">
          Book a Free Strategy Call
        </Button>
      </div>
    </div>
  )
}
