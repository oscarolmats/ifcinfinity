import { defineConfig } from "vite";

export default defineConfig({
  // main.ts använder top-level await (t.ex. vid kamera-/IFC-loader-uppsättning),
  // vilket Vites default produktionsmål (chrome87/firefox78/safari14 - äldre än
  // stödet för top-level await) inte kan bygga. Appen kräver redan moderna
  // webbläsare (File System Access API m.m.), så "esnext" kostar ingen verklig
  // kompatibilitet.
  build: {
    target: "esnext",
  },
});
