"use client";

import { useState } from "react";
import { Brand } from "./Footer";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 w-full bg-white-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10 z-10 site-header">
      <a href="#inicio" aria-label="INOVE WEBSITES — início">
        <Brand />
      </a>
      <nav
        aria-label="Navegação principal"
        className={menuOpen ? "nav-links open" : "nav-links"}
      >
        <a href="#sobre" onClick={() => setMenuOpen(false)}>
          Sobre a Inove
        </a>
        <a href="#projetos" onClick={() => setMenuOpen(false)}>
          Projetos
        </a>
        <a href="#contato" onClick={() => setMenuOpen(false)}>
          Contato
        </a>
      </nav>
      <a className="button nav-cta" href="#contato">
        Vamos conversar <ArrowUpRight size={17} />
      </a>
      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
