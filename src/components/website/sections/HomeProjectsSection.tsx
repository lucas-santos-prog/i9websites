import { ArrowUpRight } from "lucide-react";

export default function HomeProjectsSection() {
  return (
    <section className="projects section-wrap" id="projetos">
      <div className="section-label">
        <span className="small-dot" /> NOSSO TRABALHO{" "}
        <span className="section-number">02 /</span>
      </div>
      <div className="projects-heading">
        <div>
          <h2>
            Veja o que
            <br />
            <span>podemos fazer.</span>
          </h2>
          <p>Cada negócio tem sua história. Cada website, seu propósito.</p>
        </div>
        <span className="project-count">
          UM PROJETO. MUITAS POSSIBILIDADES. <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="project-card">
        <a
          className="project-preview real-preview"
          href="https://www.resenhafutebolclube.com.br"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visitar Resenha FC — abre em nova aba"
        >
          <div className="browser-frame">
            <div className="browser-bar">
              <span className="browser-dots">● ● ●</span>
              <span>resenhafutebolclube.com.br</span>
              <ArrowUpRight size={12} />
            </div>
            <img
              src={"/resenha-preview.png"}
              alt="Prévia real do website Resenha FC, com jogadores de futebol e identidade visual esportiva"
              loading="lazy"
            />
          </div>
        </a>
        <div className="project-info">
          <div>
            <span className="tag">WEBSITE</span>
            <h3>Resenha FC</h3>
            <p>Futebol, idiomas e uma presença digital com personalidade.</p>
          </div>
          <a
            className="project-visit"
            href="https://www.resenhafutebolclube.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visitar projeto <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
