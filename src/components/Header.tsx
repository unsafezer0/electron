import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  version?: string;
}

export default function Header({ version }: HeaderProps) {
  return (
    <header className="flex w-full items-center justify-between border-b border-border px-6 py-3">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Electron App</span>
        {version && (
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] tabular-nums text-muted-foreground">
            v{version}
          </span>
        )}
      </div>
      <ThemeToggle />
    </header>
  );
}
