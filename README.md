# Monarch AV Solutions Marketing Website

A production-ready marketing website for Monarch AV Solutions, an AV production company based in Portland, Oregon. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Design**: Clean, minimal design with black/white color scheme and blue accent color
- **Responsive**: Fully responsive design that works on all devices
- **SEO Optimized**: Complete SEO setup with metadata, OpenGraph, sitemap, robots.txt, and JSON-LD schema
- **Contact Form**: Accessible contact form with honeypot spam protection
- **Multiple Pages**: Home, Services, Weddings, Corporate, Rentals, About, and Contact pages
- **Reusable Components**: Header, Footer, CTA, ServiceCard, PackageCard, TestimonialCard, FAQAccordion, Process, and WhatToExpect components

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

### Build

Create a production build:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Project Structure

```
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── contact/
│   │   ├── layout.tsx            # Contact page metadata
│   │   └── page.tsx              # Contact page with form
│   ├── corporate/
│   │   └── page.tsx              # Corporate events page
│   ├── rentals/
│   │   └── page.tsx              # Equipment rentals page
│   ├── services/
│   │   └── page.tsx              # Services overview page
│   ├── weddings/
│   │   └── page.tsx              # Wedding services page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with Header/Footer
│   ├── page.tsx                  # Home page
│   ├── robots.ts                 # Robots.txt configuration
│   └── sitemap.ts                # Sitemap configuration
├── components/
│   ├── CTA.tsx                   # Call-to-action component
│   ├── FAQAccordion.tsx         # FAQ accordion component
│   ├── Footer.tsx                # Footer component
│   ├── Header.tsx                # Sticky header with navigation
│   ├── PackageCard.tsx           # Package pricing card
│   ├── Process.tsx               # Process steps component
│   ├── ServiceCard.tsx           # Service card component
│   ├── TestimonialCard.tsx       # Testimonial card component
│   └── WhatToExpect.tsx          # What to expect section
├── lib/
│   └── config.ts                 # Company configuration (update here!)
├── public/
│   └── images/                   # Image placeholders (replace with real images)
└── package.json
```

## Configuration

### Company Information

Update company information in `lib/config.ts`:

```typescript
export const companyConfig = {
  name: 'Monarch AV Solutions',        // Company name
  phone: '(503) 555-0123',             // Update phone number
  email: 'info@monarchavsolutions.com', // Update email
  // ... other settings
}
```

### Domain & URLs

The site is configured for `monarchavsolutions.com`. If you use a different domain, update:
- `app/sitemap.ts` - Update `baseUrl` with your actual domain
- `app/robots.ts` - Update sitemap URL with your actual domain
- `app/layout.tsx` - Update OpenGraph URL if needed

### Images

Replace placeholder images in `public/images/` with actual photos:
- `audio.jpg` - Audio equipment
- `video.jpg` - Video equipment
- `lighting.jpg` - Lighting equipment
- `staging.jpg` - Staging equipment
- `livestream.jpg` - Livestream setup
- `breakout.jpg` - Breakout room
- `equipment.jpg` - General AV equipment
- `wedding.jpg` - Wedding setup
- `corporate.jpg` - Corporate event
- `about.jpg` - Team/company photo
- `audio-rental.jpg` - Audio rental
- `video-rental.jpg` - Video rental
- `lighting-rental.jpg` - Lighting rental
- `staging-rental.jpg` - Staging rental

### Testimonials

Testimonials are marked as examples in the code. Replace them with real testimonials in:
- `app/page.tsx` - Home page testimonials

## Contact Form

The contact form includes:
- Honeypot spam protection (hidden `website` field)
- Form validation
- API route at `/api/contact` that logs submissions to console

**To implement email notifications:**
1. Update `app/api/contact/route.ts`
2. Add email service (e.g., Resend, SendGrid, Nodemailer)
3. Send notification email and confirmation email

## SEO Features

- **Metadata**: Page-specific titles and descriptions
- **OpenGraph**: Social media sharing tags
- **JSON-LD Schema**: LocalBusiness schema for Google
- **Sitemap**: Auto-generated sitemap at `/sitemap.xml`
- **Robots.txt**: Configured at `/robots.txt`

## Customization

### Colors

Update the accent color in `tailwind.config.ts`:

```typescript
colors: {
  accent: '#3B82F6', // Change to your brand color
}
```

### Typography

Font sizes and spacing can be adjusted in `app/globals.css` using Tailwind utility classes.

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

Build the project and deploy the `.next` folder:

```bash
npm run build
```

The `out` directory will contain the static export (if using static export).

## Notes

- All testimonials are example/test data and should be replaced
- Images are placeholder SVGs and should be replaced with actual photos
- Contact form currently logs to console - implement email service for production
- Update domain URLs in sitemap and robots.txt before going live

## License

Private - All rights reserved.

