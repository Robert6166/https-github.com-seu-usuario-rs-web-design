import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { openWhatsApp } from "../../lib/whatsapp";

const LINKS = [
  { href: "#sobre", label: "Quem somos" },
  { href: "#servicos", label: "O que criamos" },
  { href: "#mecanismo", label: "Como funciona" },
  { href: "#projetos", label: "Projetos" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-bg/70 backdrop-blur-md">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm text-white">
            RS
          </span>
          <span className="hidden sm:inline">Web Design</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-text-muted md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button onClick={() => openWhatsApp()}>Quero meu site</Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-bg/95 md:hidden">
          <ul className="section-shell flex flex-col gap-4 py-5 text-sm">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-text-muted hover:text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Button onClick={() => openWhatsApp()} className="w-full">
                Quero meu site
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
