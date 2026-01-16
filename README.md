# Dream State AI Website

A modern, responsive website for Dream State AI - an AI development and consulting company. Built with Next.js 16, Tailwind CSS 4, and Radix UI components.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🚀 Features

- **Modern UI/UX** - Clean, professional design with smooth animations
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **Interactive Components**
  - AI Chatbot with predefined responses
  - ROI Calculator with real-time calculations
  - Booking system with date/time selection
  - Testimonials carousel with auto-play
- **Performance Optimized** - Fast loading with Next.js App Router
- **Accessibility** - WCAG 2.1 AA compliant with ARIA labels
- **SEO Ready** - Optimized metadata and structured data
- **Security Headers** - X-Frame-Options, X-Content-Type-Options, X-XSS-Protection

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | [Next.js 16](https://nextjs.org/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| UI Components | [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) |

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles and CSS variables
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Homepage
├── components/             # React components
│   ├── ui/                 # shadcn/ui component library
│   ├── header.tsx          # Navigation header
│   ├── hero.tsx            # Hero section
│   ├── services.tsx        # Services/Solutions grid
│   ├── roi-calculator.tsx  # Interactive ROI calculator
│   ├── booking.tsx         # Consultation booking form
│   ├── ai-chatbot.tsx      # Floating AI chatbot
│   ├── footer.tsx          # Footer with newsletter
│   └── ...                 # Other components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── public/                 # Static assets
└── styles/                 # Additional styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/salmanjoyiaa/dsai.git
cd dsai

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint for code quality |

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/salmanjoyiaa/dsai)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Environment Variables

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

See `.env.example` for available environment variables.

## 📝 TODO: Backend Integration

The following features are currently frontend-only and need backend integration:

- [ ] **Booking Form Submission** - Connect to calendar API (Cal.com, Calendly, or custom)
- [ ] **Newsletter Subscription** - Integrate with email service (Mailchimp, ConvertKit, Resend)
- [ ] **AI Chatbot** - Connect to OpenAI API or custom LLM for dynamic responses
- [ ] **Contact Form** - Add email notifications (SendGrid, AWS SES)
- [ ] **Analytics Events** - Track conversions and user interactions

## 🎨 Customization

### Theme Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.55 0.2 258);
  --accent: oklch(0.65 0.15 272);
  /* ... other variables */
}
```

### Adding Components

This project uses [shadcn/ui](https://ui.shadcn.com/). Add new components:

```bash
npx shadcn@latest add [component-name]
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact

**Dream State AI**
- Website: [dreamstateai.com](https://dreamstateai.com)
- Email: contact@dreamstateai.com

---

Built with ❤️ by Dream State AI
