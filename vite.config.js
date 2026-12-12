import react from "@vitejs/plugin-react";
export default {
  root: "app",
  envDir: "..",
  plugins: [react()],
  build: {outDir: "../dist", emptyOutDir: true}
};
