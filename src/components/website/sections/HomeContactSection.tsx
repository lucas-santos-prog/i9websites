import { ArrowUpRight, CircleCheck, Mail, Plus } from "lucide-react";
import React from "react";
import ContactForm from "../forms/ContactForm";

export default function HomeContactSection() {
  return (
    <section className="contact section-wrap" id="contato">
      <div className="contact-copy">
        <div className="section-label">
          <span className="small-dot" /> VAMOS CONVERSAR{" "}
          <span className="section-number">03 /</span>
        </div>
        <h2>
          Uma boa ideia
          <br />
          merece um
          <br />
          <span>bom começo.</span>
        </h2>
        <p>
          Conte o que você tem em mente.
          <br />
          Vamos encontrar o melhor caminho para
          <br className="desktop-break" /> transformar sua ideia em um website.
        </p>
        <a className="contact-email" href="mailto:contato@i9websites.com.br">
          <Mail size={17} /> contato@i9websites.com.br{" "}
          <ArrowUpRight size={16} />
        </a>
        <div className="contact-note">
          <Plus size={19} />
          <span>
            Sem fórmulas prontas.
            <br />
            Seu negócio é o nosso ponto de partida.
          </span>
        </div>
      </div>
      <div className="contact-form-wrap">
        <ContactForm />
      </div>
      {/* <div className="contact-form-wrap reveal">
        {mutation.data?.ok ? (
          <div className="success-message" role="status">
            <CircleCheckff size={44} />
            <h3>Sua ideia chegou até nós!</h3>
            <p>
              Seu pedido foi registrado. Vamos conversar pelo e-mail que você
              informou.
            </p>
            <button
              className="button"
              onClick={() => {
                mutation.reset();
                setProjectType("");
              }}
            >
              Enviar outra ideia <ArrowUpRight size={18} />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3>Vamos falar do seu projeto?</h3>
            <p>O primeiro passo é conhecer sua ideia.</p>
            <div className="form-row">
              <label>
                Seu nome
                <input
                  name="name"
                  placeholder="Como podemos te chamar?"
                  maxLength={100}
                  required
                  autoComplete="name"
                />
              </label>
              <label>
                Empresa
                <input
                  name="company"
                  placeholder="Nome do seu negócio"
                  maxLength={150}
                  required
                  autoComplete="organization"
                />
              </label>
            </div>
            <label>
              Seu e-mail
              <input
                name="email"
                type="email"
                placeholder="voce@empresa.com.br"
                maxLength={255}
                required
                autoComplete="email"
              />
            </label>
            <label htmlFor="project-type">O que você precisa?</label>
            <Select value={projectType} onValueChange={setProjectType}>
              <SelectTrigger id="project-type" className="project-select">
                <SelectValue placeholder="Selecione o tipo de projeto" />
              </SelectTrigger>
              <SelectContent>
                {projectTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <label className="message-label">
              Conte um pouco sobre sua ideia
              <textarea
                name="message"
                placeholder="O que você imagina para o seu projeto?"
                rows={4}
                maxLength={3000}
                required
              />
            </label>
            <div className="honeypot" aria-hidden="true">
              <label>
                Deixe vazio
                <input name="trap" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="button submit-button"
              type="submit"
              disabled={!ready || mutation.isPending}
            >
              {mutation.isPending
                ? "Enviando sua ideia…"
                : "Enviar minha ideia"}
              <ArrowUpRight size={19} />
            </button>
            <span className="form-footnote">
              Seus dados serão usados apenas para conversar sobre o projeto.
            </span>
          </form>
        )}
      </div> */}
    </section>
  );
}
