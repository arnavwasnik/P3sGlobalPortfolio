# P3S Global - Parag Wasnik Business Consultant Website

A professional, responsive single-page website for business consultant Parag Wasnik (P3S Global). Built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with beautiful desktop layouts
- **Professional Corporate Styling**: Clean blue palette with subtle animations
- **Smooth Scrolling Navigation**: Active section highlighting and smooth transitions
- **Interactive Components**: 
  - Hero section with key metrics
  - About section with professional bio and timeline
  - Services grid with detailed offerings
  - Achievements cards with impressive metrics
  - Gallery with lightbox functionality
  - Contact form with validation
  - YouTube video integration
  - Free ebook download section

## Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast development and build tool
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd p3s-global-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navigation.tsx   # Main navigation with smooth scrolling
│   ├── Hero.tsx         # Hero section with background image
│   ├── About.tsx        # About section with bio and timeline
│   ├── Services.tsx     # Services grid and expertise areas
│   ├── Companies.tsx    # Past experience company logos
│   ├── Achievements.tsx # Key metrics and achievements
│   ├── Gallery.tsx      # Image gallery with lightbox
│   ├── Contact.tsx      # Contact form and information
│   └── Footer.tsx       # Footer with links and contact info
├── pages/
│   ├── Index.tsx        # Main landing page
│   └── NotFound.tsx     # 404 error page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── index.css           # Global styles and design system
```

## Adding Assets

### Images
Place your images in the `public/assets/` directory:

```
public/assets/
├── hero.jpg            # Hero background image (1920x1080)
├── gallery1.jpg        # Gallery images
├── gallery2.jpg
├── gallery3.jpg
├── gallery4.jpg
├── gallery5.jpg
├── gallery6.jpg
├── company1.png        # Company logos
├── company2.png
├── company3.png
├── company4.png
├── company5.png
└── company6.png
```

### Recommended Image Specifications
- **Hero Image**: 1920x1080px (16:9 ratio)
- **Gallery Images**: 800x600px minimum
- **Company Logos**: PNG format with transparent background, 200x100px

## Customization

### Colors and Design System
The design system is defined in `src/index.css`. Key variables include:
- `--primary`: Main brand color (professional blue)
- `--secondary`: Secondary color (dark gray)
- `--accent`: Accent color (bright blue)

### Content Updates
Update content in the respective component files:
- **Personal Information**: `src/components/About.tsx`
- **Services**: `src/components/Services.tsx`
- **Achievements**: `src/components/Achievements.tsx`
- **Contact Information**: `src/components/Contact.tsx`

### YouTube Videos
Update YouTube video URLs in `src/components/Contact.tsx` in the YouTube section.

## Build and Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### Preview Production Build
```bash
npm run preview
```

### Deployment
The built files in the `dist/` folder can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

## SEO Features

- Semantic HTML structure
- Meta tags for social sharing
- Descriptive alt text for images
- Clean URL structure
- Fast loading times

## Accessibility

- Semantic HTML elements
- Proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- Focus states for interactive elements
- Color contrast compliance

## Performance

- Lazy loading for images
- Optimized animations
- Efficient bundle size
- Fast loading times

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software for P3S Global - Parag Wasnik.

## Contact

For technical support or questions about this website:
- Email: contact@p3sglobal.com
- Website: P3SGlobal.com

---

Built with ❤️ using React + Vite + TypeScript + Tailwind CSS