import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// Vite configuration
// If you deploy to Netlify, this works out-of-the-box.
// You don't need to change the base path unless your site is served from a subdirectory.
export default defineConfig({
  plugins: [react()],
});