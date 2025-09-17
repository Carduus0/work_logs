/// <reference types="vitest" />

// import legacy from "@vitejs/plugin-legacy";
//import vue from "@vitejs/plugin-vue";
// import path from "path";
//import { defineConfig } from "vite";

// https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [
//     vue(),
//     legacy()
//   ],
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//     },
//   },
//   test: {
//     globals: true,
//     environment: 'jsdom'
//   }
// })
import vue from "@vitejs/plugin-vue";
import ViteFonts from "unplugin-fonts/vite";
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import svgLoader from "vite-svg-loader";
import Components from "unplugin-vue-components/vite";
import { NaiveUiResolver } from "unplugin-vue-components/resolvers";
import mkcert from "vite-plugin-mkcert";
import { viteStaticCopy } from "vite-plugin-static-copy";
import packageJson from "./package.json";

export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [NaiveUiResolver()],
      dts: false,
    }),
    svgLoader(),
    ViteFonts({
      custom: {
        families: [
          {
            name: "Inter",
            local: "Inter",
            src: [
              "public/fonts/Inter/Inter-Regular.woff2",
              "public/fonts/Inter/Inter-Medium.woff2",
              "public/fonts/Inter/Inter-Bold.woff2",
            ],
          },
        ],
        display: "swap",
        preload: true,
      },
    }),
    process.env.NODE_HTTPS ? mkcert() : null,
    viteStaticCopy({
      targets: [
        {
          src: "node_modules/openseadragon/build/openseadragon/images/*",
          dest: "openseadragon/images",
        },
        {
          src: "src/shared/icons/*",
          dest: "icons",
        },
      ],
    }),
  ],
  define: {
    "process.env": {},
    __APP_VERSION__: JSON.stringify(packageJson.version || ""),
    __APP_DESCRIPTION__: JSON.stringify(packageJson.description || ""),
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "/openseadragon/images": "/openseadragon/images",
    },
    extensions: [".js", ".json", ".jsx", ".mjs", ".ts", ".tsx", ".vue"],
  },
  server: {
    port: 3000,
    host: "localhost",
    https: !!process.env.NODE_HTTPS,
  },
  css: {
    preprocessorOptions: {
      sass: {
        javascriptEnabled: true,
        api: "modern-compiler",
      },
    },
  },
  esbuild: {
    logLevel: "silent",
  },
});
