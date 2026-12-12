import { createFileRoute } from "@tanstack/react-router";
import logoDark from "#/assets/logo2.png";
import logoLight from "#/assets/logo2Inv.png";
import { ThemeToggle } from "#/components/ThemeToggle";
import type { ThemeMode } from "#/components/ThemeToggle";
import { useState } from "react";
import Canvas from "./canvas";
import Button from "#/components/Button/Button";
import "./index.css";
import { NavBtn } from "#/components/NavBtn/NavBtn";

let Cards = () => {
  let cards = [];
  for (let i = 1; i < 5; i++) {
    cards.push(
      <div
        style={{ top: `${i * 50}px`, zIndex: i, left: `${i * 50}px` }}
        className="bg-red-200 w-100 h-100 border absolute "
      ></div>,
    );
  }

  return <div className="cardContainer relative h-150 w-150">{cards}</div>;
};

let Nav = () => {
  const [mode, setMode] = useState<ThemeMode>("auto");

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = mode === "auto" ? (prefersDark ? "dark" : "light") : mode;

  return (
    <nav className="flex items-center justify-start m-4">
      <div className="relative z-2 bg-black w-120 h-20 navHead flex justify-end items-end">
        <div className=" bg-sea-ink w-120 h-20 relative top-1 left-1">
          <div className="bg-white  flex gap-5 justify-center items-center w-120 h-20 relative navHead3">
            <img
              src={resolved == "light" ? logoLight : logoDark}
              className="w-20 h-20"
              alt="logo"
            />
            <div>
              <h1 className="font-bold text-xl word navhead1">RITISH DAS</h1>
              <span className="navdesc"> WEB DEVELOPMENT AGENCY </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-gray-400 h-17 w-[50vw] z-1 relative -left-15 links flex justify-around items-center">
        <NavBtn active="active" href="/">
          01 HOME
        </NavBtn>
        <NavBtn href="https://ritishdas.github.io">02 WORKS</NavBtn>
        <NavBtn>03 ABOUT</NavBtn>

        <NavBtn>04 SERVICES</NavBtn>
        <NavBtn>05 PORTFOLIO</NavBtn>
      </div>

      <ThemeToggle mode={mode} setMode={setMode} />
    </nav>
  );
};

let App = () => {
  return (
    <div>
      <div className="relative z-10">
        <Nav />
        <div className="hero h-[80vh] flex justify-around items-center">
          <div className="head relative text-8xl">
            <span className="absolute text-6xl font-bold -top-15 -left-2">
              +
            </span>
            <p>WE</p>
            <p>DESIGN</p>
            <p>DEVELOP</p>
            <p>DEPLOY</p>

            <div className="bg-sea-ink h-3  w-20 mt-5 ml-1 rounded-sm"> </div>

            <p className="text-sm my-12  font-sans font-bold">
              A WEB DEVELOPMENT AGENCY BUILDING FAST , RELIABLE AND SCALABLE WEB
              PRODUCTS FOR MODERN BUSINESS
            </p>

            <div className="border flex justify-around">
              <Button className="text-lg">Start a Project</Button>
              <Button className="text-lg" variant="outline">
                View Our Work
              </Button>
            </div>
          </div>

          <div>
            <Cards />
          </div>
        </div>
      </div>

      <Canvas />
    </div>
  );
};

export const Route = createFileRoute("/")({
  loader: async () => {},
  component: App,
});
