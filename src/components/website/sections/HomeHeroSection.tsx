import { ArrowRight, ArrowUpRight, Check, Layers3 } from "lucide-react";
import sculpture from "/inove-sculpture.png";
export default function HomeHeroSection() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="small-dot" /> IDEIAS REAIS. WEBSITES BEM FEITOS.
          </span>
          <h1>
            Seu negócio merece
            <br />
            um website à<br />
            <span>altura da sua ideia.</span>
          </h1>
          <p>
            Simples para começar. Pronto para crescer.
            <br />
            Criamos websites sob medida, com design e qualidade
            <br className="desktop-break" /> que fazem seu negócio ir além.
          </p>
          <div className="hero-actions">
            <a className="button" href="#contato">
              Vamos tirar sua ideia do papel <ArrowUpRight size={19} />
            </a>
            <a className="text-link" href="#projetos">
              Conheça nosso trabalho <ArrowRight size={17} />
            </a>
          </div>
          <div className="hero-proof">
            <span>
              <Check size={14} /> Sob medida
            </span>
            <span>
              <Check size={14} /> Sem complicação
            </span>
            <span>
              <Check size={14} /> Feito para evoluir
            </span>
          </div>
        </div>
        <div className="hero-art">
          <img
            src={"/inove-sculpture.png"}
            alt="Escultura de vidro azul com curvas conectadas, representando criatividade e evolução digital"
            fetchPriority="high"
          />
          <div className="art-note">
            <span className="note-icon">
              <Layers3 size={19} />
            </span>
            <span>
              O próximo passo do seu negócio.
              <br />
              <strong>Uma presença digital de verdade.</strong>
            </span>
            <ArrowUpRight size={17} />
          </div>
          <span className="art-caption">
            DESIGN COM PROPÓSITO. POSSIBILIDADES SEM LIMITES.
          </span>
        </div>
      </div>
      <div className="hero-bottom">
        <span>MENOS COMPLEXIDADE. MAIS POSSIBILIDADES.</span>
        <a href="#sobre">
          Conheça a Inove <span className="scroll-icon">↓</span>
        </a>
      </div>
    </section>
  );
}
