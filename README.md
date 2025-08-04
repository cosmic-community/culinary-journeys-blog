# Culinary Journeys Blog

![App Preview](https://imgix.cosmicjs.com/e88d58c0-715d-11f0-a051-23c10f41277a-photo-1559339352-11d035aa65de-1754330858700.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A beautifully crafted food travel blog built with Next.js 15 and Cosmic. This application showcases culinary adventures from around the world, featuring immersive storytelling, stunning photography, and an intuitive reading experience.

## Features

- 📖 **Dynamic Blog System** - Automatically displays food travel posts with rich markdown content
- 👥 **Author Profiles** - Showcases food writers with their expertise and social media links
- 🏷️ **Category Navigation** - Browse by Street Food, Fine Dining, Food Culture, and Local Markets
- 📱 **Responsive Design** - Optimized viewing experience across all devices
- ⚡ **Fast Performance** - Server-side rendering with Next.js 15 and image optimization
- 🔍 **SEO Optimized** - Built-in meta tags and structured data for search engines
- 🎨 **Modern UI** - Clean, magazine-style layout with Tailwind CSS

## Clone this Bucket and Code Repository

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Bucket and Code Repository](https://img.shields.io/badge/Clone%20this%20Bucket-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=6890f612f32878cede782bd7&clone_repository=68912e2add977d3467eb5525)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a food travel blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js website that uses my existing objects in this bucket

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Cosmic** - Content management system
- **React Markdown** - Markdown content rendering
- **Lucide React** - Modern icon library

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your content bucket

### Installation

1. Clone this repository:
```bash
git clone <your-repo-url>
cd culinary-journeys-blog
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Start the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching Posts with Connected Objects
```typescript
const response = await cosmic.objects
  .find({ type: 'posts', 'metadata.published': true })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1) // Include connected author and category objects
  .sort('created_at')
```

### Getting a Single Post
```typescript
const response = await cosmic.objects
  .findOne({ type: 'posts', slug: postSlug })
  .depth(1) // Include author and category details
```

### Fetching Categories
```typescript
const response = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

## Cosmic CMS Integration

This application integrates with your Cosmic content model:

- **Posts** - Food travel blog posts with markdown content, featured images, and connections to authors and categories
- **Authors** - Food writers with profiles, photos, and social media links
- **Categories** - Content organization (Street Food, Fine Dining, Food Culture, Local Markets)

The content structure supports:
- Rich text content with markdown formatting
- Image galleries with automatic optimization
- Author attribution and profiles
- Category-based content organization
- SEO-friendly URLs and metadata

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Netlify
1. Build the project: `bun run build`
2. Deploy the `out` folder to Netlify
3. Set environment variables in Netlify dashboard

### Other Platforms
This Next.js application can be deployed to any platform that supports Node.js applications.

<!-- README_END -->