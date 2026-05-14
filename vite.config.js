import { rollupVersion } from "vite";

export default {
  server: {
    port: 3000
  },
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        main: "tours.html",
        main: "about.html",
      }
    }
  }
}
