// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output. The Vercel adapter (for the contact API route) is added in step 3.
export default defineConfig({
  site: 'https://www.example.de', // TODO: replace with the client's domain
  vite: { plugins: [tailwindcss()] },
});
