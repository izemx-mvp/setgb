import { useEffect, useRef, useState } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { Reveal } from "@/components/motion";
import { CountUp } from "@/components/motion";
import { site } from "@/config/site";
import { useMediaQuery, useScrollEffects } from "./use-home-motion";

// One sentence per step of site.method (same order).
const stepTexts: Record<string, string> = {
  "Études préalables": "Lecture du site, des données et du besoin pour poser un cadre clair.",
  Faisabilité: "Scénarios comparés sur les plans technique, économique et réglementaire.",
  "Cahier des charges": "Exigences formalisées pour consulter les entreprises sur des bases nettes.",
  Exécution: "Plans d'implantation, de coffrage, de ferraillage et détails de réalisation.",
  Ordonnancement: "Planning des tâches, interfaces et risques analysés avant le démarrage.",
  "Coordination & pilotage": "Réunions de chantier, suivi des travaux et comptes rendus réguliers.",
  Réception: "Vérifications finales et levée des réserves pour livrer un ouvrage conforme.",
};

export function HomeMethod() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const effects = useScrollEffects();
  const pinned = desktop && effects;
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - track.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const progress = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section className="hm-method" aria-labelledby="hm-method-title">
      <div
        ref={pinRef}
        className="hm-method-pin"
        style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
      >
        <div className={pinned ? "hm-method-sticky" : "hm-method-static"}>
          <div className="page-container hm-method-head">
            <Reveal>
              <div className="hm-section-label hm-section-label-light">
                <span>03</span> Notre méthode
              </div>
              <h2 id="hm-method-title" className="hm-title hm-title-light">
                Sept étapes,
                <br />
                <em>de l'étude à l'ouvrage.</em>
              </h2>
            </Reveal>
            <p className="hm-method-hint" aria-hidden="true">
              {pinned ? "Faites défiler →" : null}
            </p>
          </div>

          <div className="hm-method-viewport">
            <m.ol
              ref={trackRef}
              className="hm-method-track"
              style={pinned ? { x } : undefined}
            >
              {site.method.map((step, index) => (
                <li key={step} className="hm-step">
                  <span className="hm-step-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step}</h3>
                  <p>{stepTexts[step] ?? ""}</p>
                  <span className="hm-step-line" aria-hidden="true" />
                </li>
              ))}
            </m.ol>
          </div>

          <div className="page-container">
            <div className="hm-method-progress" aria-hidden="true">
              <m.span style={pinned ? { width: progress } : { width: "100%" }} />
            </div>
          </div>
        </div>
      </div>

      <div className="page-container">
        <dl className="hm-stats">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
