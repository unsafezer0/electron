export default function Footer() {
  return (
    <footer className="flex w-full items-center justify-center border-t border-border py-4">
      <p className="text-xs text-muted-foreground/60">
        Built by{" "}
        <a
          href="https://github.com/unsafezer0"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          unsafezero
        </a>
      </p>
    </footer>
  );
}
