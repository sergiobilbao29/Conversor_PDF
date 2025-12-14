import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { amount } = await request.json()

    console.log("[v0] Received donation request for amount:", amount)

    if (!amount || amount < 1) {
      return NextResponse.json({ error: "The minimum amount is $1 USD" }, { status: 400 })
    }

    const getBaseUrl = () => {
      const host = request.headers.get("host")
      const protocol = request.headers.get("x-forwarded-proto") || "http"

      console.log("[v0] Host:", host, "Protocol:", protocol)

      if (host) {
        return `${protocol}://${host}`
      }

      if (process.env.NEXT_PUBLIC_APP_URL) {
        const url = process.env.NEXT_PUBLIC_APP_URL
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
          return `https://${url}`
        }
        return url
      }

      return "http://localhost:3000"
    }

    const baseUrl = getBaseUrl()
    console.log("[v0] Base URL:", baseUrl)

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY

    if (!stripeSecretKey) {
      console.error("[v0] Stripe secret key not configured")
      return NextResponse.json(
        { error: "Stripe is not configured. Please contact the administrator." },
        { status: 500 },
      )
    }

    const stripeAmount = Math.round(amount * 100)
    console.log("[v0] Stripe amount (in cents):", stripeAmount)

    const params = new URLSearchParams()
    params.append("payment_method_types[]", "card")
    params.append("payment_method_types[]", "link")
    params.append("line_items[0][price_data][currency]", "usd")
    params.append("line_items[0][price_data][product_data][name]", "Donation to PDFConvert")
    params.append("line_items[0][price_data][unit_amount]", stripeAmount.toString())
    params.append("line_items[0][quantity]", "1")
    params.append("mode", "payment")
    params.append("success_url", `${baseUrl}/donation-success`)
    params.append("cancel_url", `${baseUrl}/donation-failure`)

    console.log("[v0] Creating Stripe checkout session...")

    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${stripeSecretKey}`,
      },
      body: params.toString(),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("[v0] Stripe error:", JSON.stringify(error))
      return NextResponse.json({ error: "Error processing payment with Stripe" }, { status: 500 })
    }

    const data = await response.json()
    console.log("[v0] Stripe checkout session created:", data.id)
    console.log("[v0] Checkout URL:", data.url)

    return NextResponse.json({
      success: true,
      checkoutUrl: data.url,
      sessionId: data.id,
    })
  } catch (error) {
    console.error("[v0] Error processing donation:", error)
    return NextResponse.json(
      { error: `Error processing donation: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 },
    )
  }
}
