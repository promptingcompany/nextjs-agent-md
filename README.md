# Next.js Agentic Markdown

A powerful Next.js application for markdown conversion and processing with intelligent routing capabilities. This project provides a seamless way to serve markdown files as web pages with automatic URL routing and comprehensive Next.js documentation.

## Features

- 🔄 **Automatic Markdown Routing**: URLs ending with `.md` are automatically processed and served
- 📚 **Comprehensive Documentation**: Built-in Next.js documentation with examples and best practices
- 🎨 **Theme Support**: Dark/light mode compatible styling with CSS variables
- 🚀 **Modern Stack**: Built with Next.js 14+ App Router, TypeScript, and Tailwind CSS
- 🛠️ **Middleware Integration**: Custom middleware for intelligent URL rewriting

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd next-agentic-md
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.template .env
```

Then edit the `.env` file and fill in the necessary environment variables:
```env
# Add your environment variables here
# Example:
# DATABASE_URL=your_database_url
# API_KEY=your_api_key
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
next-agentic-md/
├── src/
│   └── app/
│       ├── _md/                 # Markdown processing routes
│       │   └── [[...path]]/
│       │       └── route.ts     # Dynamic markdown handler
│       ├── docs/                # Documentation pages
│       │   ├── layout.tsx       # Docs navigation layout
│       │   ├── page.tsx         # Main docs page
│       │   ├── getting-started/ # Getting started guide
│       │   ├── routing/         # Routing documentation
│       │   ├── components/      # Components guide
│       │   ├── data-fetching/   # Data fetching guide
│       │   ├── api-routes/      # API routes guide
│       │   ├── styling/         # Styling guide
│       │   └── deployment/      # Deployment guide
│       ├── globals.css          # Global styles
│       ├── layout.tsx           # Root layout
│       └── page.tsx             # Home page
├── middleware.ts                # Custom middleware for .md routing
├── next.config.js              # Next.js configuration
└── README.md                   # This file
```

## How Markdown Routing Works

The application uses custom middleware to automatically handle markdown files:

1. **URL Detection**: When a user visits a URL ending with `.md` (e.g., `/docs/guide.md`)
2. **Middleware Processing**: The middleware intercepts the request and removes the `.md` extension
3. **Route Rewriting**: The request is rewritten to `/_md/docs/guide` 
4. **Dynamic Handling**: The catch-all route at `_md/[[...path]]` processes the markdown content

### Example Usage

```
User visits: https://yoursite.com/documentation/setup.md
↓ Middleware processes
Internal route: /_md/documentation/setup
↓ Route handler processes
Returns: Processed markdown content
```

## Documentation

Visit `/docs` to access the comprehensive Next.js documentation including:

- **Getting Started**: Installation and setup guide
- **Routing**: App Router, dynamic routes, and navigation
- **Components**: Server and Client Components best practices
- **Data Fetching**: Caching, revalidation, and fetching strategies
- **API Routes**: Building REST endpoints with Route Handlers
- **Styling**: CSS Modules, Tailwind CSS, and theming
- **Deployment**: Vercel, Docker, and self-hosting options

## Development

### Key Files

- `middleware.ts`: Handles automatic `.md` URL routing
- `src/app/_md/[[...path]]/route.ts`: Processes markdown requests
- `src/app/docs/`: Contains all documentation pages
- `src/app/docs/layout.tsx`: Provides navigation for documentation

### Adding New Documentation

1. Create a new folder in `src/app/docs/your-topic/`
2. Add a `page.tsx` file with your content
3. Update the navigation in `src/app/docs/layout.tsx`
4. Use theme-aware colors (`bg-background`, `text-foreground`, etc.)

## Environment Variables

This project uses environment variables for configuration. Make sure to:

1. Copy `.env.template` to `.env`
2. Fill in all required variables
3. Never commit `.env` to version control
4. Use `NEXT_PUBLIC_` prefix for client-side variables

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Tailwind CSS](https://tailwindcss.com/docs) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/docs/) - Typed JavaScript

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## Deployment

### Vercel (Recommended)

The easiest way to deploy this app is using [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

### Docker

Build and run with Docker:

```bash
docker build -t next-agentic-md .
docker run -p 3000:3000 next-agentic-md
```

### Self-Hosting

Build for production:

```bash
npm run build
npm start
```

For more deployment options, check out the [deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## License

This project is licensed under the MIT License - see the LICENSE file for details.
