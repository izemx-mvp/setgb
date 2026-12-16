import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EngineeringSketch } from "@/components/blueprint";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { useScrollEffects } from "./use-home-motion";

const statement =
  "Structure, lots techniques, voirie, réseaux, assainissement : nous les étudions ensemble, pour que chaque choix tienne compte des autres — et que votre projet reste cohérent du premier croquis à la réception.";

const points = [
  {
    title: "Une gestion globale",
    text: "Une seule équipe pour tous les lots techniques : moins d'interfaces, moins de surprises sur le chantier.",
  },
  {
    title: "Des coûts optimisés",
    text: "Les variantes sont comparées tôt, quand elles peuvent encore faire évoluer le budget.",
  },
  {
    title: "Des limites anticipées",
    text: "Qui fait quoi, et jusqu'où : les limites de prestations sont fixées avant les travaux.",
  },
];

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(1, start + 2 / total)], [0.16, 1]);
  return (
    <>
      <m.span style={{ opacity }}>{word}</m.span>{" "}
    </>
  );
}

export function HomeManifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const effects = useScrollEffects();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="positionnement" className="hm-section hm-manifesto">
      <div className="page-container">
        <div className="hm-section-label">
          <span>01</span> Notre positionnement
        </div>

        <h2 className="sr-only">Tous les lots techniques, une seule équipe</h2>
        <p ref={ref} className="hm-statement">
          {effects
            ? words.map((word, index) => (
                <Word
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))
            : statement}
        </p>

        <div className="hm-manifesto-grid">
          <Stagger as="ol" className="hm-points">
            {points.map((point, index) => (
              <StaggerItem as="li" key={point.title}>
                <span className="hm-point-num">0{index + 1}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem as="li" className="hm-points-link">
              <Link to="/le-bureau" className="hm-link">
                Découvrir le bureau <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </StaggerItem>
          </Stagger>

          <Reveal className="hm-sheet">
            <div className="hm-sheet-drawing">
              <EngineeringSketch />
            </div>
            {/* Title block (cartouche), as on a real drawing sheet. */}
            <dl className="hm-cartouche" aria-hidden="true">
              <div>
                <dt>Bureau</dt>
                <dd>S.E.T.G.B MAROC</dd>
              </div>
              <div>
                <dt>Phase</dt>
                <dd>Études d'exécution</dd>
              </div>
              <div>
                <dt>Échelle</dt>
                <dd>1:100</dd>
              </div>
              <div>
                <dt>Indice</dt>
                <dd>A</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
