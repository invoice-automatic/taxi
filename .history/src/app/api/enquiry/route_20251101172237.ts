import { NextResponse } from 'next/server';
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    let data: any = {};
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await request.json();
    } else {
      const form = await request.formData();
      data = Object.fromEntries(form.entries());
      if (!data.name && (data.firstName || data.lastName)) {
        data.name = `${data.firstName || ''} ${data.lastName || ''}`.trim();
      }
    }

    const {
      tripType,
      pickup,
      dropoff,
      destination,
      date,
      time,
      luggage,
      passengers,
      name,
      phone,
      email,
      vehicleType,
      flightNumber,
      subject,
      message,
    } = data || {};

    // Use shared Zod schema for server-side validation if possible.
    try {
      const { enquirySchema, zodErrorToFieldMap } = await import('../../utils/validation');
      const parsed = enquirySchema.safeParse(data);
      if (!parsed.success) {
        const fieldMap = zodErrorToFieldMap(parsed.error);
        return NextResponse.json({ errors: fieldMap }, { status: 400 });
      }
    } catch (err) {
      // If Zod isn't available at runtime (not installed), fall back to basic checks
      const errors: Record<string, string> = {};
      const requiredFields: Array<[string, any, string]> = [
        ['pickup', pickup, 'Pickup is required'],
        ['dropoff', dropoff, 'Dropoff is required'],
        ['date', date, 'Date is required'],
        ['time', time, 'Time is required'],
        ['name', name, 'Name is required'],
        ['phone', phone, 'Phone is required'],
        ['email', email, 'Email is required'],
      ];

      for (const [key, value, msg] of requiredFields) {
        if (!value || String(value).trim() === '') errors[key] = msg;
      }

      const emailStr = email ? String(email).trim() : '';
      const simpleEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailStr && !simpleEmailRegex.test(emailStr)) {
        errors.email = 'Invalid email format';
      }

      if (Object.keys(errors).length > 0) {
        return NextResponse.json({ errors }, { status: 400 });
      }
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || 'info@london-airport-transfers.com';
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmailResend = process.env.RESEND_FROM_EMAIL || 'no-reply@example.com';
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    const htmlLines: string[] = [];
    const push = (label: string, value?: string) => {
      if (value) htmlLines.push(`<p><strong>${label}:</strong> ${String(value)}</p>`);
    };

    push('Trip Type', tripType);
    push('Name', name);
    push('Phone', phone);
    push('Email', email);
    push('Pickup', pickup);
    push('Dropoff', dropoff);
    push('Destination', destination);
    push('Flight Date', date);
    push('Flight Time', time);
    push('Passengers', passengers);
    push('Bags', luggage);
    push('Vehicle Type', vehicleType);
    push('Flight Number', flightNumber);
    push('Subject', subject);
    push('Message', message);

    const emailSubject = subject || 'New Enquiry from Website';

    if (smtpHost && smtpUser && smtpPass && smtpPort) {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from: smtpUser,
        to: toEmail,
        subject: emailSubject,
        html: `<div>${htmlLines.join('')}</div>`,
      });
    } else if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromEmailResend,
          to: [toEmail],
          subject: emailSubject,
          html: `<div>${htmlLines.join('')}</div>`,
        }),
      });
      if (!resendRes.ok) {
        const text = await resendRes.text();
        return NextResponse.json({ error: 'Email send failed', details: text }, { status: 500 });
      }
    } else {
      return NextResponse.json({ error: 'Email not configured: set SMTP_* or RESEND_* env vars' }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}


