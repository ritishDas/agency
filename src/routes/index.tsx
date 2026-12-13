import { createFileRoute } from "@tanstack/react-router";
import "./index.css";
import Canvas from "./components/canvas";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { ResponsiveDesign } from "./components/ResponsiveDesign";
import { Features } from "./components/Features";

function App() {
  return (
    <div className="min-h-screen">
      <Canvas />
      <div className="relative z-10">
        <Nav />
        <Hero />
      </div>

      <ResponsiveDesign />
      <Features />
    </div>
  );
}

export const Route = createFileRoute("/")({
  loader: async () => {},
  component: App,
});
