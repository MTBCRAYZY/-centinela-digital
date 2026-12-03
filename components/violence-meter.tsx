"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Phone,
} from "lucide-react";
import {
  meterLevels,
  meterSupport,
  type Support,
  type SupportId,
} from "@/lib/violence-meter";
import { Button } from "./ui";
import styles from "./violence-meter.module.css";

function Bilingual({ en, es }: { en: string; es: string }) {
  return (
    <span className={styles.bilingual}>
      <span lang="en">{en}</span>
      <span lang="es">{es}</span>
    </span>
  );
}

function SupportEntry({ id }: { id: SupportId }) {
  const { name, service, href, phone }: Support = meterSupport[id];
  return (
    <li>
      <strong>
        <Bilingual {...name} />
      </strong>
      <p>
        <Bilingual {...service} />
      </p>
      {phone && (
        <a className="text-link" href={`tel:${phone}`}>
          <Phone size={16} aria-hidden="true" />
          <Bilingual en={`Call ${phone}`} es={`Llamar al ${phone}`} />
        </a>
      )}
      {href?.startsWith("/") && (
        <Link className="text-link" href={href}>
          {href === "/estudiantes" ? (
            <Bilingual en="Student support" es="Espacio estudiantil" />
          ) : (
            <Bilingual
              en="View in support directory"
              es="Ver en el directorio"
            />
          )}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {href && !href.startsWith("/") && (
        <a
          className="text-link"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Bilingual en="Official website" es="Sitio oficial" />
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function ViolenceMeter() {
  const [language, setLanguage] = useState<"es" | "en">("es");
  return (
    <div className={`page ${styles.meter}`} lang={language}>
      <div
        className={styles.languages}
        role="group"
        aria-label={language === "es" ? "Idioma" : "Language"}
      >
        <Button
          type="button"
          variant="outline"
          lang="es"
          aria-pressed={language === "es"}
          onClick={() => setLanguage("es")}
        >
          Español
        </Button>
        <Button
          type="button"
          variant="outline"
          lang="en"
          aria-pressed={language === "en"}
          onClick={() => setLanguage("en")}
        >
          English
        </Button>
      </div>
      <header className={styles.intro}>
        <div>
          <h1>
            <Bilingual en="Violence Meter" es="Violentómetro digital" />
          </h1>
          <p>
            <Bilingual
              en="Open any warning sign to see what you can do and where to get help. You can ask for help at any level."
              es="Abre cualquier señal para saber qué puedes hacer y a quién acudir. Puedes pedir ayuda en cualquier nivel."
            />
          </p>
        </div>
        <div className={styles.emergency}>
          <p>
            <Bilingual
              en="In immediate danger in Mexico?"
              es="¿Estás en peligro inmediato en México?"
            />
          </p>
          <Button asChild>
            <a href="tel:911">
              <Phone size={18} aria-hidden="true" />
              <Bilingual en="Call 911" es="Llamar al 911" />
            </a>
          </Button>
        </div>
      </header>
      <nav
        className={styles.scale}
        aria-label={language === "es" ? "Niveles de riesgo" : "Risk levels"}
      >
        {meterLevels.map((level, index) => (
          <a
            key={level.id}
            href={`#meter-${level.id}`}
            data-level={level.id}
            className={styles.scaleLink}
          >
            <span className={styles.number}>{index + 1}</span>
            <Bilingual {...level.name} />
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <div className={styles.levels}>
        {meterLevels.map((level, index) => (
          <section
            className={styles.level}
            data-level={level.id}
            key={level.id}
            aria-labelledby={`meter-${level.id}`}
          >
            <h2 id={`meter-${level.id}`} tabIndex={-1}>
              <span className={styles.number}>{index + 1}</span>
              <Bilingual {...level.name} />
            </h2>
            {level.situations.map((situation) => (
              <details key={situation.name.en} className={styles.situation}>
                <summary>
                  <Bilingual {...situation.name} />
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <div className={styles.guidance}>
                  <h3>
                    <Bilingual en="What you can do" es="Qué puedes hacer" />
                  </h3>
                  <p>
                    <Bilingual {...situation.action} />
                  </p>
                  <h3>
                    <Bilingual en="Where to get help" es="A quién acudir" />
                  </h3>
                  <ul className={styles.directory}>
                    {situation.support.map((id) => (
                      <SupportEntry key={id} id={id} />
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </section>
        ))}
      </div>
      <footer className={styles.actions}>
        <Button variant="outline" asChild>
          <Link href="/ayuda">
            <Bilingual en="Support directory" es="Directorio de apoyo" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/reportar">
            <Bilingual en="Make a report" es="Crear un reporte" />
          </Link>
        </Button>
      </footer>
    </div>
  );
}
