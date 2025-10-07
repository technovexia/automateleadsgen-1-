"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, CheckCircle2, Calendar } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { SchedulerEmbed } from "@/components/scheduler-embed"

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "",
    leadVolume: "",
    challenge: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data?.error || "Failed to submit")
      }
      setSubmitted(true)
    } catch (err: any) {
      setError(err?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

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
            <Link
              href="/blog"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Blog
            </Link>
          </nav>
          <Button size="sm" asChild>
            <Link href="/booking">Book a Call</Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {!submitted ? (
              <>
                <div className="text-center mb-12">
                  <Badge variant="secondary" className="mb-4">
                    Book Your Free Strategy Call
                  </Badge>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
                    Let's Discuss Your Lead Generation Goals
                  </h1>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
                    In this 15-minute call, we'll review your current process, identify opportunities, and create a
                    custom automation plan for your business.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Pre-Call Form */}
                  <Card className="p-8">
                    <h2 className="text-2xl font-bold mb-6">Tell Us About Your Business</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="businessType">Business Type *</Label>
                        <select
                          id="businessType"
                          name="businessType"
                          required
                          value={formData.businessType}
                          onChange={handleChange}
                          className="w-full mt-2 px-3 py-2 rounded-lg border border-border bg-background text-sm"
                        >
                          <option value="">Select your industry</option>
                          <option value="healthcare">Healthcare</option>
                          <option value="fitness">Fitness & Wellness</option>
                          <option value="realestate">Real Estate</option>
                          <option value="coaching">Coaching & Consulting</option>
                          <option value="saas">SaaS</option>
                          <option value="localservices">Local Services</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="leadVolume">Current Monthly Lead Volume *</Label>
                        <select
                          id="leadVolume"
                          name="leadVolume"
                          required
                          value={formData.leadVolume}
                          onChange={handleChange}
                          className="w-full mt-2 px-3 py-2 rounded-lg border border-border bg-background text-sm"
                        >
                          <option value="">Select range</option>
                          <option value="0-10">0-10 leads/month</option>
                          <option value="10-50">10-50 leads/month</option>
                          <option value="50-100">50-100 leads/month</option>
                          <option value="100-500">100-500 leads/month</option>
                          <option value="500+">500+ leads/month</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="challenge">Biggest Challenge *</Label>
                        <textarea
                          id="challenge"
                          name="challenge"
                          required
                          value={formData.challenge}
                          onChange={handleChange}
                          placeholder="What's your biggest lead generation challenge right now?"
                          rows={4}
                          className="w-full mt-2 px-3 py-2 rounded-lg border border-border bg-background text-sm resize-none"
                        />
                      </div>

                      {error && <div className="text-sm text-destructive -mt-2">{error}</div>}
                      <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? "Continuing..." : "Continue to Calendar"}
                        {!loading && <Calendar className="ml-2 h-4 w-4" />}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting, you agree to receive follow-up communications from AutomateLeadsGen.
                      </p>
                    </form>
                  </Card>

                  {/* What to Expect */}
                  <div className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-bold mb-4">What to Expect on the Call</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">Review Your Current Process</p>
                            <p className="text-sm text-muted-foreground">
                              We'll discuss how you currently capture and follow up with leads
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">Identify Opportunities</p>
                            <p className="text-sm text-muted-foreground">
                              We'll pinpoint where automation can have the biggest impact
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">Custom Automation Plan</p>
                            <p className="text-sm text-muted-foreground">
                              You'll leave with a clear roadmap for automating your lead flow
                            </p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold">No Pressure</p>
                            <p className="text-sm text-muted-foreground">
                              This is a strategy session, not a sales pitch. We'll only recommend what makes sense for
                              you.
                            </p>
                          </div>
                        </li>
                      </ul>
                    </Card>

                    <Card className="p-6 bg-accent/5 border-accent/20">
                      <h3 className="text-lg font-bold mb-2">100% Free. No Obligation.</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        This strategy call is completely free with no strings attached. Even if we're not the right fit,
                        you'll walk away with actionable insights you can implement immediately.
                      </p>
                    </Card>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Scheduler and confirmation */}
                <div className="max-w-5xl mx-auto mb-8">
                  <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold mb-2">Pick a Time That Works</h2>
                    <p className="text-muted-foreground">
                      Your details were saved. Now schedule your free strategy call below.
                    </p>
                  </div>
                  <SchedulerEmbed />
                  <p className="text-xs text-muted-foreground mt-4 text-center">
                    If the scheduler doesn&apos;t load,{" "}
                    <a
                      href={process.env.NEXT_PUBLIC_SCHEDULER_URL || "https://calendly.com/your-handle/intro-call-15"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-primary"
                    >
                      open it in a new tab
                    </a>
                    .
                  </p>
                </div>
                <Card className="p-12 text-center max-w-2xl mx-auto">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">You're All Set!</h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    Thank you for booking a strategy call with us. We'll send you a calendar invite and a reminder 24
                    hours before your scheduled call.
                  </p>
                  <div className="bg-muted/50 rounded-lg p-6 mb-8">
                    <p className="text-sm text-muted-foreground mb-2">Check your email for:</p>
                    <ul className="text-sm space-y-1">
                      <li>✓ Calendar invite with meeting link</li>
                      <li>✓ Pre-call questionnaire (optional)</li>
                      <li>✓ 24-hour reminder before your call</li>
                    </ul>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild>
                      <Link href="/">Back to Home</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/blog">Read Our Blog</Link>
                    </Button>
                  </div>
                </Card>
              </>
            )}
          </div>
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
                  <Link href="/contact" className="hover:text-foreground transition-colors">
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
