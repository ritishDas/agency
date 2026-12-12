import { useEffect } from "react";
import Button from "./Button/Button";

export type ThemeMode = "light" | "dark" | "auto";

function getInitialMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "auto";
  }

  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark" || stored === "auto") {
    return stored;
  }

  return "auto";
}

function applyThemeMode(mode: ThemeMode) {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = mode === "auto" ? (prefersDark ? "dark" : "light") : mode;

  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(resolved);

  if (mode === "auto") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", mode);
  }

  document.documentElement.style.colorScheme = resolved;
}

export function ThemeToggle({
  mode,
  setMode,
}: {
  mode: ThemeMode;
  setMode: Function;
}) {
  useEffect(() => {
    const initialMode = getInitialMode();
    setMode(initialMode);
    applyThemeMode(initialMode);
  }, []);

  useEffect(() => {
    if (mode !== "auto") {
      return;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyThemeMode("auto");

    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, [mode]);

  function toggleMode() {
    const nextMode: ThemeMode =
      mode === "light" ? "dark" : mode === "dark" ? "auto" : "light";
    setMode(nextMode);
    applyThemeMode(nextMode);
    window.localStorage.setItem("theme", nextMode);
  }

  const label =
    mode === "auto"
      ? "Theme mode: auto (system). Click to switch to light mode."
      : `Theme mode: ${mode}. Click to switch mode.`;

  return (
    <div className=" relative p-3 flex justify-center items-center ">
      <div className="z-4 w-4 h-4 absolute left-0 top-0 border-l-2 border-t-2 border-foreground "></div>
      <div className="z-4 w-4 h-4 absolute left-0 bottom-0 border-l-2 border-b-2 border-foreground "></div>
      <div className="z-4 w-4 h-4 absolute right-0 top-0 border-r-2 border-t-2 border-foreground "></div>
      <div className="z-4 w-4 h-4 absolute right-0 bottom-0 border-r-2 border-b-2 border-foreground "></div>
      <Button
        type="button"
        className="border-0 px-15 py-2 font-bold"
        onClick={toggleMode}
        aria-label={label}
        title={label}
      >
        {mode === "auto" ? "AUTO" : mode === "dark" ? "DARK" : "LIGHT"}
      </Button>
    </div>
  );
}
