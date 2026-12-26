import { ArrowUpRight, Layers3, Monitor, Sparkles } from "lucide-react";

export default function HomeAboutSection() {
  return (
    <section className="about section-wrap" id="sobre">
      <div className="section-label">
        <span className="small-dot" /> SOBRE A INOVE{" "}
        <span className="section-number">01 /</span>
      </div>
      <div className="about-heading">
        <h2>
          O seu próximo passo.
          <br />
          <span>Sem passos maiores que você.</span>
        </h2>
        <p>
          Você não precisa de um projeto complexo para ter uma presença
          profissional. Precisa do website certo para o momento do seu negócio.
        </p>
      </div>
      <div className="about-grid">
        <div className="about-visual">
          <img
            src={"/inove-devices.png"}
            alt="Exemplo ilustrativo de um website adaptado para computador e celular"
            loading="lazy"
          />
          <div className="visual-caption">
            <span>
              <span className="small-dot" /> DO PRIMEIRO CLIQUE AO PRÓXIMO NÍVEL
            </span>
            <ArrowUpRight size={20} />
          </div>
        </div>
        <div className="about-content">
          <h3>
            Pequenos negócios.
            <br />
            Grandes possibilidades.
          </h3>
          <p>
            A Inove é para quem está começando, quer profissionalizar sua
            presença online ou dar uma nova cara ao seu negócio.
          </p>
          <p>
            Entendemos sua ideia e criamos o que realmente faz sentido. Uma base
            bem feita hoje, com espaço para as oportunidades de amanhã.
          </p>
          <div className="about-values">
            <div>
              <span className="value-icon">
                <Sparkles size={20} />
              </span>
              <span>
                <strong>Design que representa você</strong>
                <small>Profissional, cuidadoso e com a sua identidade.</small>
              </span>
            </div>
            <div>
              <span className="value-icon">
                <Monitor size={20} />
              </span>
              <span>
                <strong>Qualidade em cada detalhe</strong>
                <small>Uma boa experiência, no computador e no celular.</small>
              </span>
            </div>
            <div>
              <span className="value-icon">
                <Layers3 size={20} />
              </span>
              <span>
                <strong>Uma estrutura que acompanha você</strong>
                <small>Comece com o essencial. Evolua quando precisar.</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
