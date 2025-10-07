import { NextResponse } from "next/server"
import { z } from "zod"
import { createServerSupabase } from "@/lib/supabase/server"

const BookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  businessType: z.string().min(2),
  leadVolume: z.string().min(1),
  challenge: z.string().min(10),
})

async function syncToCRM(payload: {
  source: "booking"
  name: string
  email: string
  businessType: string
  leadVolume: string
  challenge: string
}) {
  // HubSpot (preferred if token provided)
  const hubspotToken = process.env.HUBSPOT_API_KEY
  if (hubspotToken) {
    try {
      const nameParts = payload.name.split(" ")
      const firstname = nameParts.slice(0, -1).join(" ") || payload.name
      const lastname = nameParts.slice(-1).join(" ") || "Unknown"

      const hsRes = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hubspotToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          properties: {
            email: payload.email,
            firstname,
            lastname,
            lifecyclestage: "lead",
            message: `[Booking] ${payload.challenge}`,
            industry: payload.businessType,
            hs_lead_status: "NEW",
            source: "AutomateLeadsGen",
          },
        }),
      })
      // Non-blocking: ignore failure to not impact UX
      await hsRes.text().catch(() => null)
      return
    } catch {
      // swallow errors
      return
    }
  }

  // Google Sheets Web App fallback (simple webhook)
  const sheetsWebhook = process.env.SHEETS_WEBHOOK_URL
  if (sheetsWebhook) {
    try {
      await fetch(sheetsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "booking",
          submitted_at: new Date().toISOString(),
          ...payload,
        }),
      })
    } catch {
      // swallow
    }
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = BookingSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 })
    }

    const supabase = createServerSupabase()
    const { error } = await supabase.from("bookings").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      business_type: parsed.data.businessType,
      lead_volume: parsed.data.leadVolume,
      challenge: parsed.data.challenge,
    })

    if (error) {
      return NextResponse.json({ error: "Failed to save submission" }, { status: 500 })
    }

    // best-effort CRM sync, non-blocking
    syncToCRM({
      source: "booking",
      name: parsed.data.name,
      email: parsed.data.email,
      businessType: parsed.data.businessType,
      leadVolume: parsed.data.leadVolume,
      challenge: parsed.data.challenge,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 })
  }
}
