"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, Mail, Phone, Clock, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
          <div className="max-w-5xl mx-auto">
            {!submitted ? (
              <>
                <div className="text-center mb-12">
                  <Badge variant="secondary" className="mb-4">
                    Get in Touch
                  </Badge>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Contact Us</h1>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
                    Have a question? We're here to help. Send us a message and we'll respond within 24 hours.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Contact Form */}
                  <Card className="p-8">
                    <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name">Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help..."
                          rows={6}
                          className="w-full mt-2 px-3 py-2 rounded-lg border border-border bg-background text-sm resize-none"
                        />
                      </div>

                      {error && <div className="text-sm text-destructive -mt-2">{error}</div>}
                      <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                      </Button>

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>We respond within 24 hours</span>
                      </div>
                    </form>
                  </Card>

                  {/* Contact Information */}
                  <div className="space-y-6">
                    <Card className="p-6">
                      <h3 className="text-xl font-bold mb-4">Other Ways to Reach Us</h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Mail className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold mb-1">Email</p>
                            <a
                              href="mailto:hello@automateleadsgen.com"
                              className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              hello@automateleadsgen.com
                            </a>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Phone className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold mb-1">Phone</p>
                            <a
                              href="tel:+15551234567"
                              className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              +1 (555) 123-4567
                            </a>
                            <p className="text-xs text-muted-foreground mt-1">Mon-Fri, 9am-5pm EST</p>
                          </div>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-6 bg-accent/5 border-accent/20">
                      <h3 className="text-lg font-bold mb-3">Prefer to Talk?</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Book a free 15-minute strategy call to discuss your lead generation goals and see how we can
                        help.
                      </p>
                      <Button className="w-full" asChild>
                        <Link href="/booking">Book a Free Call</Link>
                      </Button>
                    </Card>

                    <Card className="p-6">
                      <h3 className="text-lg font-bold mb-3">Frequently Asked Questions</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Looking for quick answers? Check out our FAQ section for common questions about our services,
                        pricing, and implementation.
                      </p>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/#faq">View FAQ</Link>
                      </Button>
                    </Card>
                  </div>
                </div>
              </>
            ) : (
              <Card className="p-12 text-center max-w-2xl mx-auto">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Thank you for reaching out. We've received your message and will respond within 24 hours.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 mb-8">
                  <p className="text-sm text-muted-foreground mb-2">What happens next?</p>
                  <ul className="text-sm space-y-1">
                    <li>✓ We'll review your message</li>
                    <li>✓ A team member will respond within 24 hours</li>
                    <li>✓ Check your spam folder just in case</li>
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <Link href="/">Back to Home</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/booking">Book a Strategy Call</Link>
                  </Button>
                </div>
              </Card>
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
