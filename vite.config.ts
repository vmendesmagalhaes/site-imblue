import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";

function syncLocalesToDist(): Plugin {
  return {
    name: "sync-locales-to-dist",
    closeBundle() {
      const srcDir = path.resolve(__dirname, "./src/i18n/locales");
      const outDir = path.resolve(__dirname, "./dist/locales");
      fs.mkdirSync(outDir, { recursive: true });
      for (const file of fs.readdirSync(srcDir)) {
        if (file.endsWith(".json")) {
          fs.copyFileSync(path.join(srcDir, file), path.join(outDir, file));
        }
      }

      // Generate physical /portfolio/index.html so direct access & refresh work on any host without .htaccess
      const distIndex = path.resolve(__dirname, "./dist/index.html");
      const portfolioDir = path.resolve(__dirname, "./dist/portfolio");
      if (fs.existsSync(distIndex)) {
        fs.mkdirSync(portfolioDir, { recursive: true });
        fs.copyFileSync(distIndex, path.join(portfolioDir, "index.html"));
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), syncLocalesToDist()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
