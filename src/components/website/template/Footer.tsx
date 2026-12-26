import { ArrowUpRight } from "lucide-react";
import React from "react";

export function Brand() {
  return (
    <span className="brand">
      INOVE<span className="brand-dot">.</span>
      <span className="brand-sub">WEBSITES</span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <a href="#inicio" aria-label="INOVE WEBSITES — voltar ao início">
        <Brand />
      </a>
      <span>Simples no começo. Incrível em cada detalhe.</span>
      <div>
        <span>© 2027 Inove Websites</span>
        <a href="#inicio" aria-label="Voltar ao topo">
          <ArrowUpRight size={18} />
        </a>
      </div>
    </footer>
  );
}
