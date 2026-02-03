# Student Council Website

A professional Next.js starter template for college student council websites.

## Features

- **Modern Stack**: Built with Next.js 15, React 18, and TypeScript
- **Styled with Tailwind CSS**: Clean, responsive design out of the box
- **Ready-to-Use Pages**: Home, About, Events, Team, and Contact pages
- **Professional Layout**: Header with navigation and footer included
- **Easy to Customize**: Clean code structure for teams to build upon

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/              # Next.js App Router pages
│   ├── about/        # About page
│   ├── events/       # Events page
│   ├── team/         # Team page
│   ├── contact/      # Contact page
│   ├── layout.tsx    # Root layout with Header & Footer
│   └── page.tsx      # Home page
├── components/       # React components
│   ├── Header.tsx    # Navigation header
│   └── Footer.tsx    # Footer component
└── public/           # Static files

```

## Customization Guide

### Update Content
- Edit page content in the `app/` directory
- Modify navigation links in `components/Header.tsx`
- Update footer information in `components/Footer.tsx`

### Styling
- Global styles are in `app/globals.css`
- Use Tailwind CSS classes for styling components
- Customize colors in `tailwind.config.ts`

### Adding New Pages
1. Create a new folder in `app/` directory
2. Add a `page.tsx` file
3. Update navigation in `Header.tsx`

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

## Deployment

The easiest way to deploy your Next.js app is to use [Vercel](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
