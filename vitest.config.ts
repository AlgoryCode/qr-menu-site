import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    env: {
      APP_ENV: "stage",
    },
  },
  resolve: {
    alias: [
      {
        find: /^@\/themes\/(.+)/,
        replacement: `${path.resolve(__dirname, "./themes")}/$1`,
      },
      {
        find: "@/components/menu-templates/shared",
        replacement: path.resolve(__dirname, "./themes/shared"),
      },
      {
        find: "@/components/menu-templates/chef",
        replacement: path.resolve(__dirname, "./themes/chef"),
      },
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
  },
});
