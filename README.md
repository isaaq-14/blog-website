# Static React Blog & Portfolio

A lightning-fast, purely static React application built with Vite. Features a dynamic-feeling (but entirely static) blog and a serverless contact form.

## Quick Start

1. **Install dependencies:**
   `npm install`
2. **Run local development server:**
   `npm run dev`
   *Open [http://localhost:5173](http://localhost:5173) in your browser.*

## Deployment

This app outputs pure static files, making it completely free to host.

1. **Build for production:**
   `npm run build`
2. **Deploy:**
   The build command creates a `dist/` folder. You can drag and drop this entire folder directly into **Netlify**, or upload it to an **AWS S3** bucket configured for static web hosting.

*Note on Routing:* If deploying to Netlify, ensure you add a `_redirects` file in your `public/` folder with the following rule so React Router works on refresh:
`/* /index.html   200`

## Managing Content

### Adding a Blog Post
1. Open `src/data/posts.js`.
2. Add a new object to the array following the existing schema:
   ```javascript
   {
     id: "unique-id",
     slug: "url-friendly-title",
     title: "Your Post Title",
     date: "YYYY-MM-DD",
     excerpt: "A short preview.",
     content: "The full text of your article."
   }