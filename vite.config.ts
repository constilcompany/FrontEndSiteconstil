import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("react-dom") || id.includes("react-router-dom") || /node_modules\/react\//.test(id)) {
            return "react-vendor";
          }
          if (id.includes("framer-motion") || id.includes("motion-dom")) {
            return "motion";
          }
          if (id.includes("@radix-ui")) {
            return "radix-ui";
          }
          if (id.includes("@supabase")) {
            return "supabase";
          }
          if (id.includes("@tanstack/react-query") || id.includes("@tanstack/query-core")) {
            return "query";
          }
          if (id.includes("swiper")) {
            return "swiper";
          }
          if (id.includes("@tiptap") || id.includes("prosemirror") || id.includes("tiptap-extension")) {
            return "tiptap";
          }
          if (id.includes("lucide-react")) {
            return "icons";
          }
        },
      },
    },
  },
}));
