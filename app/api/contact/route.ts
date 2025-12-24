import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Honeypot check
    if (body.website) {
      // Silent fail for bots
      return NextResponse.json({ success: true }, { status: 200 })
    }

    // Log the form submission (in production, you'd send an email, save to database, etc.)
    console.log('Contact form submission:', {
      name: body.name,
      email: body.email,
      phone: body.phone,
      eventType: body.eventType,
      eventDate: body.eventDate,
      venue: body.venue,
      guestCount: body.guestCount,
      message: body.message,
      timestamp: new Date().toISOString(),
    })

    // In production, you would:
    // - Send an email notification
    // - Save to a database
    // - Integrate with a CRM
    // - Send confirmation email to the user

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}

