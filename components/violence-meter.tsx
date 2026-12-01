import Link from "next/link";
import { ArrowRight, ChevronDown, ExternalLink, Phone } from "lucide-react";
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
    <>
      <span lang="en">{en}</span>
      <span className={styles.translation} lang="es">
        {es}
      </span>
    </>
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
      {href === "/estudiantes" && (
        <Link className="text-link" href={href}>
          <Bilingual en="Student support" es="Espacio estudiantil" />
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {href && href !== "/estudiantes" && (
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
  return (
    <div className={`page ${styles.meter}`}>
      <header className={styles.intro}>
        <h1>
          <Bilingual en="Violence Meter" es="Violentómetro digital" />
        </h1>
        <p>
          <Bilingual
            en="Open any warning sign to see what you can do and where to get help."
            es="Abre cualquier señal para saber qué puedes hacer y a quién acudir."
          />
        </p>
        <p>
          <Bilingual
            en="You can ask for help at any level. If you are in immediate danger in Mexico, call 911."
            es="Puedes pedir ayuda en cualquier nivel. Si estás en peligro inmediato en México, llama al 911."
          />
        </p>
        <Button asChild>
          <a href="tel:911">
            <Phone size={18} aria-hidden="true" />
            <Bilingual en="Call 911" es="Llamar al 911" />
          </a>
        </Button>
      </header>
      {meterLevels.map((level, index) => (
        <section
          className={`panel ${styles.level}`}
          data-level={level.id}
          key={level.id}
          aria-labelledby={`meter-${level.id}`}
        >
          <h2 id={`meter-${level.id}`}>
            <span className={styles.number}>{index + 1}</span>
            <span>
              <Bilingual {...level.name} />
            </span>
          </h2>
          {level.situations.map((situation) => (
            <details key={situation.name.en} className={styles.situation}>
              <summary>
                <span>
                  <Bilingual {...situation.name} />
                </span>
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
