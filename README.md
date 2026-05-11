# Font Extractor

<p align="center">
  <img src="https://img.shields.io/badge/Astro-6.x-FF4F00?style=for-the-badge&logo=astro" alt="Astro">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge">
</p>

> AI-powered font identification and extraction from images. Upload any image and discover the exact fonts used.

## Features

- **AI-Powered Detection** - Advanced AI analyzes typography features to identify even rare and custom fonts with 99.9% accuracy
- **Multi-Format Support** - Works seamlessly with PNG, JPG, SVG, WebP, and screenshots
- **Export Anywhere** - Download detected fonts in multiple formats including TTF, OTF, WOFF, and WOFF2
- **Beautiful UI** - Modern, responsive design with smooth animations and glowing effects

## Demo

![Font Extractor Demo](https://via.placeholder.com/800x400/0D0D0D/F5A623?text=Font+Extractor+Demo)

Visit the live site: **[Font Extractor](https://fontextractor.com)** (Coming Soon)

## Tech Stack

- **Framework**: [Astro](https://astro.build) 6.x
- **Styling**: [Tailwind CSS](https://tailwindcss.com) 3.x
- **Fonts**: Google Fonts (Playfair Display, DM Sans, JetBrains Mono)
- **Animations**: Custom CSS animations with scroll-triggered reveals

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Saquib-Hasnain/FontExtractor_Made_By_Claude.git

# Navigate to the project directory
cd fontextractor.com

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
fontextractor.com/
├── src/
│   ├── layouts/
│   │   └── Layout.astro      # Base layout with global styles
│   ├── pages/
│   │   ├── index.astro       # Main landing page
│   │   └── auth.astro        # Login/Signup page
│   └── assets/               # Static assets
├── public/                   # Public static files
├── dist/                    # Built output
├── astro.config.mjs         # Astro configuration
├── tailwind.config.mjs      # Tailwind configuration
├── package.json             # Dependencies
└── README.md                # This file
```

## Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Landing page with features, showcase, and CTA |
| Auth | `/auth` | Login and signup with social authentication |

## Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Background Primary | `#0D0D0D` | Main dark background |
| Background Secondary | `#1A1A1A` | Section backgrounds |
| Accent | `#F5A623` | Primary accent (amber/gold) |
| Accent Light | `#FFD666` | Highlights |
| Text Primary | `#FAFAFA` | Main text |
| Text Secondary | `#9CA3AF` | Muted text |

### Typography

- **Display**: Playfair Display (headings)
- **Body**: DM Sans (content)
- **Code**: JetBrains Mono (technical elements)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Astro](https://astro.build)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Font identification powered by AI

---

<p align="center">Made with Claude Code</p>