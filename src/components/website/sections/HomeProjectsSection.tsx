"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const projects = [
  {
    name: "Resenha FC",
    category: "WEBSITE",
    description: "Futebol, idiomas e uma presença digital com personalidade.",
    url: "https://www.resenhafutebolclube.com.br",
    image: "/resenha-preview.png",
    alt: "Prévia do website Resenha FC",
  },
  {
    name: "NR Elétrica",
    category: "WEBSITE",
    description:
      "Soluções em elétrica, climatização e carregadores veiculares.",
    url: "https://neryeletrica.com.br",
    image: "/nery-eletrica-preview.png",
    alt: "Prévia do website NR Elétrica",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <div className="project-card" aria-live="polite">
      <a
        className="project-preview real-preview"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar ${project.name} — abre em nova aba`}
        key={project.name}
      >
        <div className="browser-frame">
          <div className="browser-bar">
            <span className="browser-dots">● ● ●</span>
            <span>{project.url.replace("https://", "")}</span>
            <ArrowUpRight size={12} />
          </div>

          <img src={project.image} alt={project.alt} loading="lazy" />
        </div>
      </a>

      <div className="project-info">
        <div>
          <span className="tag">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>

        <a
          className="project-visit"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar projeto <ArrowUpRight size={19} />
        </a>
      </div>
    </div>
  );
}

export default function HomeProjectsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [activeProject, setActiveProject] = useState(0);

  const project = projects[activeProject];

  useEffect(() => {
    if (!api) return;

    const updateIndex = () => {
      setActiveProject(api.selectedScrollSnap());
    };

    updateIndex();

    api.on("select", updateIndex);

    return () => {
      api.off("select", updateIndex);
    };
  }, [api]);

  return (
    <section className="projects section-wrap" id="projetos">
      <div className="section-label">
        <span className="small-dot" /> NOSSO TRABALHO{" "}
        <span className="section-number">02 /</span>
      </div>
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <div className="projects-heading">
          <div>
            <h2>
              Veja o que
              <br />
              <span>podemos fazer.</span>
            </h2>
            <p>Cada negócio tem sua história. Cada website, seu propósito.</p>
          </div>

          <div className="project-navigation">
            <span className="project-count">
              PROJETOS REAIS. MUITAS POSSIBILIDADES.
            </span>

            <div className="project-arrows">
              <CarouselPrevious />

              <span className="project-index">
                {String(activeProject + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>

              <CarouselNext />
            </div>
          </div>
        </div>

        <CarouselContent>
          {projects.map((project, index) => (
            <CarouselItem key={index}>
              <ProjectCard project={project} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
