# TechAI Portfolio Website

A modern, professional portfolio for Abdul Wahab, showcasing expertise in AI Engineering, Digital Marketing Strategy, and Skills Development. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion, featuring an animated, responsive design with dark/light theme support.

## 🎨 Features

- **Modern Design**: Clean, minimalist interface with smooth animations
- **Theme Support**: Dark/light mode toggle with system preference fallback
- **Responsive**: Mobile-first approach with responsive breakpoints
- **Performance Optimized**: Client-side rendering with optimized animations
- **Accessibility**: Semantic HTML and proper ARIA attributes

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom theme tokens
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd tech-ai-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
src/
├── app/              # Next.js app router pages
│   ├── blog/         # Blog section pages  
│   ├── globals.css   # Global styles
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── components/       # Reusable UI components
├── context/          # React context providers
└── data/             # Static data
```

## 🚀 Deployment

### Vercel

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to a Git repository
2. Import your project into Vercel
3. Vercel will automatically detect the Next.js framework and build settings
4. Your site will be deployed with every push to the main branch

### Environment Variables

This project doesn't require any environment variables for basic functionality, but you may add them as needed in a `.env.local` file (which is git-ignored).

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- Portfolio: [techAI.pk](https://techai.pk)
- Connect with me through the portfolio site for professional inquiries
