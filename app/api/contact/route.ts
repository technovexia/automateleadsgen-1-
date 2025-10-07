import { NextResponse } from "next/server"
import { z } from "zod"
import { createServerSupabase } from "@/lib/supabase/server"

const ContactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
})

async function syncToCRM(payload: { source: "contact"; name: string; email: string; message: string }) {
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
            message: `[Contact] ${payload.message}`,
            source: "AutomateLeadsGen",
          },
        }),
      })
      await hsRes.text().catch(() => null)
      return
    } catch {
      return
    }
  }

  const sheetsWebhook = process.env.SHEETS_WEBHOOK_URL
  if (sheetsWebhook) {
    try {
      await fetch(sheetsWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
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
    const parsed = ContactSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload", details: parsed.error.flatten() }, { status: 400 })
    }

    const supabase = createServerSupabase()
    const { error } = await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
    })

    if (error) {
      return NextResponse.json({ error: "Failed to save message" }, { status: 500 })
    }

    // best-effort CRM sync, non-blocking
    syncToCRM({ source: "contact", name: parsed.data.name, email: parsed.data.email, message: parsed.data.message })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 })
  }
}
