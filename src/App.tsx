import { useEffect, useState } from "react";
import { ThemeContext, useThemeProvider } from "./hooks/useTheme";
import { ShieldCheck, Lightning, Palette } from "@phosphor-icons/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FeatureCard from "./components/FeatureCard";

function App() {
  const themeCtx = useThemeProvider();
  const [version, setVersion] = useState("");

  useEffect(() => {
    window.electronAPI?.getAppVersion().then(setVersion);
  }, []);

  return (
    <ThemeContext.Provider value={themeCtx}>
      <div className="flex h-screen w-full select-none flex-col bg-background text-foreground">
        <Header version={version} />

        <main className="flex flex-1 flex-col items-center overflow-y-auto px-8 py-12">
          <div className="my-auto flex w-full max-w-2xl flex-col items-center gap-10">
            <div className="flex flex-col items-center gap-5">
              <img
                src="./logo.svg"
                alt="Logo"
                className="h-16 w-16 transition-transform duration-300 hover:scale-105"
              />
              <div className="flex flex-col items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  Electron App
                </h1>
                <p className="max-w-sm text-center text-sm leading-relaxed text-muted-foreground">
                  A minimal, secure template for building desktop apps with
                  Electron, React, and TypeScript.
                </p>
              </div>
            </div>

            <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              <FeatureCard
                icon={<ShieldCheck size={18} />}
                title="Secure by Default"
                description="Context isolation enabled with a typed preload bridge. No raw Node access in the renderer."
              />
              <FeatureCard
                icon={<Lightning size={18} />}
                title="Vite + HMR"
                description="Fast dev server with hot module replacement. See changes instantly without restarting Electron."
              />
              <FeatureCard
                icon={<Palette size={18} />}
                title="Themed with shadcn"
                description="Light and dark modes with CSS variables. Drop in shadcn/ui components and they just work."
              />
            </div>

            <p className="text-[13px] text-muted-foreground/60">
              Edit{" "}
              <code className="rounded-md border border-border bg-card px-1.5 py-0.5 text-xs">
                src/App.tsx
              </code>{" "}
              to start building
            </p>
          </div>
        </main>

        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
