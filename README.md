# JG University — Modern Landing Page Redesign

A beautifully crafted, fully responsive Next.js + Tailwind CSS landing page inspired by [jguni.in](https://jguni.in), redesigned with a modern dark academic aesthetic.

---

## ✨ Features

- **Full-Screen Hero** with animated rotating words, floating orbs, glassmorphism stats strip
- **Animated Counters** that trigger on scroll
- **About Section** with split layout + floating cards
- **Programs Section** with 4 filterable tabs (UG · PG · Doctoral · Certificate) — 55+ programs
- **Strengths Section** — 8 cards with hover animations
- **Leaders Section** — President + DG profiles with quotes
- **Campus Section** — facilities grid with visual cards
- **Testimonials Carousel** — auto-play with thumbnail strip (8 alumni)
- **Partners Marquee** — infinite scrolling logo strip
- **CTA Section** — contact form area + deadline notice
- **Footer** — full links, social, schools, address
- **Sticky Glassmorphism Navbar** with mobile drawer
- **Custom scroll animations** (reveal left/right/up)
- **Custom scrollbar** (gradient blue → gold)
- **Fully responsive** for all screen sizes

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS 3.4**
- **Lucide React** (icons)
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body)

---

## 🚀 Getting Started

### 1. Clone / Download

```bash
git clone https://github.com/your-username/jg-university-landing.git
cd jg-university-landing
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
jg-university/
├── app/
│   ├── globals.css         # All custom styles + animations
│   ├── layout.js           # Root layout + Google Fonts
│   └── page.js             # Main page (imports all sections)
├── components/
│   ├── Navbar.jsx          # Sticky nav with mobile drawer
│   ├── Hero.jsx            # Full-screen hero with animations
│   ├── Stats.jsx           # Animated counter strip
│   ├── About.jsx           # About section split layout
│   ├── Programs.jsx        # Tabbed programs explorer (55+ programs)
│   ├── Strengths.jsx       # 8 strength cards
│   ├── Leaders.jsx         # Leadership profiles
│   ├── Campus.jsx          # Campus facilities
│   ├── Testimonials.jsx    # Auto-play carousel
│   ├── Partners.jsx        # Infinite marquee
│   ├── CTA.jsx             # Admissions CTA + contact
│   ├── Footer.jsx          # Full footer
│   └── ScrollInit.jsx      # Global scroll reveal init
├── hooks/
│   └── useScrollAnimation.js  # Custom scroll reveal + counter hooks
├── package.json
├── tailwind.config.js
├── next.config.mjs
└── jsconfig.json
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `navy-950` | `#020B18` | Main background |
| `navy-900` | `#040F1E` | Section alternate |
| `sapphire-500` | `#1D6BF3` | Primary accent |
| `gold-500` | `#E8A020` | Highlight accent |

### Typography
- **Display font**: Cormorant Garamond — headings, names, large numbers
- **Body font**: DM Sans — body text, UI labels, navigation

### Animations
- Scroll-reveal (up, left, right) with `IntersectionObserver`
- Counter animations on scroll entry
- Floating orbs via CSS keyframes
- Infinite marquee for partners
- Typeword cycling in hero
- Glassmorphism hover lift effects

---

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the `.next` folder via Netlify CLI or drag-drop
```

---

## 📝 Notes

- All program links point to actual jguni.in pages
- Contact info sourced from jguni.in
- Campus visuals use styled placeholder blocks — replace with actual `next/image` components pointing to campus photos for production
- Add real campus photo URLs in `components/Campus.jsx`

---

## 📬 Submission Info

Built for: Vikas — vikas@codingjr.online  
Deadline: 17 May 2026  

**Submission includes:**
1. GitHub Repository Link
2. Hosted Demo Link (Vercel)
3. Demo Video (Desktop + Mobile walkthrough)

---

Built with ❤️ in Ahmedabad.
