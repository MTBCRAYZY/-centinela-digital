"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  House,
  FilePlus2,
  Search,
  BookOpen,
  GraduationCap,
  ListChecks,
  HeartHandshake,
  LayoutDashboard,
  ArrowUpRight,
  ArrowRight,
  LockKeyhole,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Phone,
  Check,
  EyeOff,
  Heart,
  Users,
  MessagesSquare,
  UserRound,
  Bell,
  ExternalLink,
  MapPin,
  Smartphone,
} from "lucide-react";
import { api, type Session } from "@/lib/client";
import { education, type Resource } from "@/lib/domain";
import { serviceInfo } from "@/lib/service-info";
import {
  officialSupportResources,
  supportKeywords,
} from "@/lib/support-directory";
import { Button, Notice } from "./ui";
import ReportWizard from "./report-wizard";
import ViolenceImpact from "./violence-impact";
import ViolenceMeter from "./violence-meter";
import { Tracking, MyReports, Account, Login } from "./user-pages";
import Admin from "./admin";
import InstallApp from "./install-app";
const nav = [
  { href: "/", label: "Inicio", icon: House },
  { href: "/reportar", label: "Reportar", icon: FilePlus2 },
  { href: "/seguimiento", label: "Consultar seguimiento", icon: Search },
  { href: "/informacion", label: "Conoce la violencia", icon: BookOpen },
  { href: "/violentometro", label: "Violentómetro", icon: ListChecks },
  { href: "/estudiantes", label: "Espacio estudiantil", icon: GraduationCap },
  { href: "/ayuda", label: "Encontrar ayuda", icon: HeartHandshake },
];
export default function CentinelaApp() {
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null),
    [error, setError] = useState(""),
    [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  function closeMenu() {
    setOpen(false);
    menuButton.current?.focus();
  }
  const section = nav.find(({ href }) => href === pathname)?.label;
  const refresh = () =>
    api<Session>("session")
      .then(setSession)
      .catch((e) => setError(e.message));
  useEffect(() => {
    refresh();
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const focusFrame = requestAnimationFrame(() => {
      sidebar.current
        ?.querySelector<HTMLAnchorElement>("nav a")
        ?.focus({ preventScroll: true });
    });
    const mobile = window.matchMedia("(max-width: 860px)");
    const handleViewportChange = () => {
      if (!mobile.matches) setOpen(false);
    };
    mobile.addEventListener("change", handleViewportChange);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      cancelAnimationFrame(focusFrame);
      mobile.removeEventListener("change", handleViewportChange);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  async function logout() {
    try {
      await api("auth/logout", "POST");
      await refresh();
      location.assign("/");
    } catch (e) {
      setError((e as Error).message);
    }
  }
  function exit() {
    navigator.sendBeacon("/api/auth/logout");
    location.replace("https://www.google.com");
  }
  let content: ReactNode;
  if (pathname === "/") content = <Home />;
  else if (pathname === "/reportar")
    content = <ReportWizard session={session} />;
  else if (pathname === "/seguimiento") content = <Tracking />;
  else if (pathname === "/informacion") content = <Information />;
  else if (pathname === "/violentometro") content = <ViolenceMeter />;
  else if (pathname === "/estudiantes") content = <Students />;
  else if (pathname === "/ayuda") content = <Resources />;
  else if (pathname === "/ingresar")
    content = <Login session={session} refresh={refresh} />;
  else if (pathname === "/mis-reportes" || pathname === "/notificaciones")
    content = (
      <MyReports
        session={session}
        notifications={pathname === "/notificaciones"}
      />
    );
  else if (pathname === "/cuenta")
    content = <Account session={session} refresh={refresh} />;
  else if (pathname === "/equipo") content = <Admin session={session} />;
  else if (pathname === "/privacidad" || pathname === "/terminos")
    content = (
      <Privacy terms={pathname === "/terminos"} demo={session?.demo ?? true} />
    );
  else if (pathname !== "/instalar")
    content = (
      <div className="page">
        <PageTitle
          eyebrow="CENTINELA DIGITAL"
          title="Esta página no está disponible."
          text="Puedes volver al inicio para encontrar lo que buscas."
        />
        <Button asChild>
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    );
  return (
    <div className="app-shell">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <aside
        ref={sidebar}
        id="site-sidebar"
        className={`sidebar ${open ? "is-open" : ""}`}
      >
        <Link href="/" className="brand">
          <Image
            src="/brand/centinela-digital.jpg"
            alt="Centinela Digital · Inicio"
            width={627}
            height={627}
            sizes="128px"
            preload
          />
        </Link>
        <nav aria-label="Navegación principal">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`nav-link ${pathname === href ? "active" : ""}`}
            >
              <Icon size={19} />
              {label}
            </Link>
          ))}
        </nav>
        {session?.user && (
          <>
            <div className="sidebar-label">MI ESPACIO</div>
            <nav aria-label="Mi cuenta">
              <Link
                className={`nav-link ${pathname === "/mis-reportes" ? "active" : ""}`}
                href="/mis-reportes"
              >
                <FilePlus2 size={19} />
                Mis reportes
              </Link>
              <Link
                className={`nav-link ${pathname === "/notificaciones" ? "active" : ""}`}
                href="/notificaciones"
              >
                <Bell size={19} />
                Notificaciones
              </Link>
              <Link className="nav-link" href="/cuenta">
                <UserRound size={19} />
                Mi cuenta
              </Link>
            </nav>
          </>
        )}
        <div className="sidebar-bottom">
          <Link
            href="/instalar"
            aria-current={pathname === "/instalar" ? "page" : undefined}
            className={`nav-link ${pathname === "/instalar" ? "active" : ""}`}
          >
            <Smartphone size={18} />
            Instalar la app
          </Link>
          <Link
            href="/equipo"
            className={`nav-link team-link ${pathname === "/equipo" ? "active" : ""}`}
          >
            <LayoutDashboard size={18} />
            Acceso del equipo <ArrowUpRight size={15} />
          </Link>
        </div>
      </aside>
      {open && (
        <button
          className="menu-backdrop"
          aria-hidden="true"
          tabIndex={-1}
          onClick={closeMenu}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              ref={menuButton}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-controls="site-sidebar"
              aria-expanded={open}
              onClick={() => (open ? closeMenu() : setOpen(true))}
            >
              {open ? <X /> : <Menu />}
            </button>
            <Link href="/" className="mobile-brand">
              <Image
                src="/brand/centinela-digital.jpg"
                alt="Centinela Digital · Inicio"
                width={627}
                height={627}
                sizes="60px"
              />
            </Link>
            <span className="topbar-section">
              {section ?? "Centinela Digital"}
            </span>
          </div>
          <div className="topbar-actions">
            {session?.user ? (
              <>
                <Link href="/cuenta" className="account-chip">
                  <span>{session.user.name.charAt(0)}</span>
                  <span className="account-name">{session.user.name}</span>
                </Link>
                <button
                  className="icon-button"
                  onClick={logout}
                  aria-label="Cerrar sesión"
                >
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link
                className="login-link"
                href="/ingresar"
                aria-label="Iniciar sesión"
              >
                Iniciar sesión <UserRound size={16} />
              </Link>
            )}
            <button className="exit-button" onClick={exit}>
              <LogOut size={16} /> Salida rápida
            </button>
          </div>
        </header>
        {session?.demo && (
          <div className="demo-strip">
            <span className="demo-pill">DEMOSTRACIÓN</span> Usa únicamente datos
            ficticios. Los reportes de prueba no reciben atención real.
          </div>
        )}
        {session && !session.demo && !session.accepting && (
          <Notice>
            La recepción de reportes reales aún no está habilitada.
          </Notice>
        )}
        <main id="contenido" inert={open}>
          {error && (
            <div className="page">
              <Notice tone="error">
                {error} <button onClick={refresh}>Reintentar</button>
              </Notice>
            </div>
          )}
          {content}
          <InstallApp visible={pathname === "/instalar"} />
        </main>
        <footer className="footer" inert={open}>
          <span>© {new Date().getFullYear()} Centinela Digital</span>
          <div>
            <Link href="/privacidad">Privacidad</Link>
            <Link href="/terminos">Términos de uso</Link>
            <Link href="/ayuda">Ayuda</Link>
            <Link href="/instalar">App móvil</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
export function PageTitle({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}
function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-label">Reportes y orientación</p>
          <h1>
            Tu voz importa.
            <em>Tu seguridad, también.</em>
          </h1>
          <p className="hero-description">
            Si vives o presencias una situación de violencia, aquí puedes
            reportarla, consultar los avances o encontrar opciones de ayuda.
          </p>
          <div className="hero-actions">
            <Button asChild>
              <Link href="/reportar">
                Reportar <ArrowRight size={17} />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/seguimiento">Consultar seguimiento</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/ayuda">Encontrar ayuda</Link>
            </Button>
          </div>
          <div className="hero-trust">
            <span>
              <EyeOff size={15} /> Reporte anónimo opcional
            </span>
            <span>
              <LockKeyhole size={15} /> Acceso restringido
            </span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Image
            src="/brand/orientacion.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 40vw, 35vw"
            preload
          />
        </div>
      </section>
      <Emergency />
      <section className="home-section">
        <div className="section-head">
          <div>
            <h2>Cómo reconocer la violencia</h2>
            <p>Puede tomar distintas formas. Ninguna es tu culpa.</p>
          </div>
          <Link className="text-link" href="/informacion">
            Conoce todos los tipos <ArrowRight size={16} />
          </Link>
        </div>
        <div className="education-grid">
          {education.slice(0, 4).map((v, i) => (
            <Link
              href={`/informacion#${v.name}`}
              className="education-card"
              key={v.name}
            >
              <span className={`category-icon c-${i}`}>
                {
                  [
                    <Heart key="h" />,
                    <ShieldCheck key="s" />,
                    <Users key="u" />,
                    <LockKeyhole key="l" />,
                  ][i]
                }
              </span>
              <h3>Violencia {v.name.toLowerCase()}</h3>
              <p>{v.text}</p>
              <span className="learn-link">
                Conocer más <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="student-banner">
        <div className="student-illustration">
          <GraduationCap size={40} strokeWidth={1.5} />
        </div>
        <div>
          <h2>Un espacio para estudiantes</h2>
          <p>
            Encuentra orientación si vives o presencias violencia en tu escuela.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/estudiantes">
            Ir al espacio estudiantil <ArrowUpRight size={17} />
          </Link>
        </Button>
      </section>
      <section className="home-section how-section">
        <div>
          <h2>Cómo funciona el reporte</h2>
          <p>Puedes empezar contándonos lo que sabes.</p>
        </div>
        <ol className="steps-inline" role="list">
          {[
            ["1", "Describe la situación", "Cuéntanos qué pasó."],
            ["2", "Elige tu privacidad", "Decide qué datos compartir."],
            ["3", "Consulta los avances", "Conserva tu folio y clave privada."],
          ].map(([n, t, d]) => (
            <li key={n}>
              <span aria-hidden="true">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
export function Emergency() {
  return (
    <div className="emergency">
      <div className="emergency-icon">
        <Phone size={20} />
      </div>
      <div>
        <strong>¿Estás en peligro inmediato?</strong>
        <p>
          En México, llama al <a href="tel:911">911</a>. Esta plataforma no es
          un servicio de emergencias.
        </p>
      </div>
      <a className="emergency-call" href="tel:911">
        Llamar al 911 <ArrowUpRight size={16} />
      </a>
    </div>
  );
}
function Information() {
  return (
    <div className="page">
      <PageTitle
        eyebrow="CONOCER PARA RECONOCER"
        title="La violencia no siempre se ve."
        text="Reconocer una situación puede ser difícil. Estas señales pueden ayudarte a ponerle nombre a lo que sucede."
      />
      <Button variant="outline" asChild>
        <Link href="/violentometro">
          Abrir el violentómetro <ArrowRight size={17} />
        </Link>
      </Button>
      <div className="info-grid">
        {education.map((v, i) => (
          <article className="panel info-card" id={v.name} key={v.name}>
            <span className={`category-icon c-${i % 4}`}>
              <ShieldCheck />
            </span>
            <h2>Violencia {v.name.toLowerCase()}</h2>
            <p>{v.text}</p>
            <h3>Algunas señales</h3>
            <p>{v.signs}</p>
            <div className="help-tip">
              <Heart size={18} />
              <p>{v.action}</p>
            </div>
          </article>
        ))}
      </div>
      <Notice>
        Una situación puede incluir varios tipos de violencia. No necesitas
        identificar una categoría con exactitud para buscar orientación.
      </Notice>
      <ViolenceImpact />
      <Button asChild>
        <Link href="/reportar">
          Quiero reportar una situación <ArrowRight size={17} />
        </Link>
      </Button>
      <Emergency />
    </div>
  );
}
function Students() {
  return (
    <div className="page">
      <PageTitle
        eyebrow="ESPACIO ESTUDIANTIL"
        title="Tu escuela debe ser un lugar seguro."
        text="Puedes reportar lo que te pasa o una situación que presencias, aunque involucre a compañeros, docentes u otras personas."
      />
      <div className="student-hero panel">
        <GraduationCap size={75} strokeWidth={1.2} />
        <div>
          <h2>No tienes que enfrentarlo a solas.</h2>
          <p>
            Hablar puede ser el primer paso. No necesitas una cuenta escolar ni
            compartir tu nombre para enviar un reporte.
          </p>
          <Button asChild>
            <Link href="/reportar?context=student">
              Crear un reporte escolar <ArrowUpRight size={17} />
            </Link>
          </Button>
        </div>
      </div>
      <div className="three-grid">
        {[
          [
            "Acoso entre estudiantes",
            "Burlas, exclusión, amenazas, golpes o difusión de rumores.",
          ],
          [
            "Violencia de una persona adulta",
            "Intimidación, comentarios sexuales, castigos humillantes o abuso de autoridad.",
          ],
          [
            "También puedes ser testigo",
            "Si viste una situación, cuenta lo que observaste sin investigar ni ponerte en riesgo.",
          ],
        ].map(([t, d]) => (
          <article className="panel" key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </div>
      <Notice>
        Tu reporte no se enviará automáticamente a la escuela. La canalización
        requiere una revisión del equipo y un protocolo de protección,
        especialmente si hay menores de edad.
      </Notice>
      <section className="panel">
        <h2>Antes de reportar</h2>
        <ul className="check-list">
          <li>
            <Check />
            Usa un dispositivo seguro si alguien supervisa tu actividad.
          </li>
          <li>
            <Check />
            No necesitas confrontar a la persona ni conseguir pruebas.
          </li>
          <li>
            <Check />
            Evita incluir nombres de otros estudiantes si no son necesarios.
          </li>
          <li>
            <Check />
            Si puedes hacerlo con seguridad, busca a una persona adulta de
            confianza.
          </li>
        </ul>
      </section>
      <Emergency />
    </div>
  );
}
const resourceMapSearches = new Map([
  ["directorio", "Centros de Justicia para las Mujeres, México"],
  ["edomex", "Centros de atención Secretaría de las Mujeres, Estado de México"],
  ["official-ceav", "Centros de Atención Integral CEAV, México"],
  [
    "official-ceavem",
    "Unidades de Atención a Víctimas CEAVEM, Estado de México",
  ],
  [
    "official-cacem",
    "Centro de Atención para la Convivencia Escolar Mexiquense, Toluca",
  ],
]);

const nearbyCenterTypes = [
  ["Atención a víctimas", "Centros de Atención a Víctimas del Delito"],
  [
    "Protección de menores",
    "Procuraduría de Protección de Niñas Niños y Adolescentes DIF",
  ],
  ["Apoyo a mujeres", "Centros de Justicia para las Mujeres"],
] as const;

function searchableText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function Resources() {
  const [resources, setResources] = useState<Resource[]>([]),
    [search, setSearch] = useState(""),
    [error, setError] = useState("");
  const [nearbyCenterType, setNearbyCenterType] = useState<string>(
    nearbyCenterTypes[0][1],
  );
  const [nearbyCoordinates, setNearbyCoordinates] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  useEffect(() => {
    api<{ resources: Resource[] }>("resources")
      .then((v) => setResources(v.resources))
      .catch((e) => setError(e.message));
  }, []);
  const terms = searchableText(search.trim()).split(/\s+/).filter(Boolean);
  const matchingResources = [...resources, ...officialSupportResources].filter(
    ({ id, name, description, region, kind }) => {
      const text = searchableText(
        `${name} ${description} ${region} ${kind} ${supportKeywords.get(id) ?? ""}`,
      );
      return terms.every((term) => text.includes(term));
    },
  );
  const nearbyUrl = nearbyCoordinates
    ? `https://www.google.com/maps/search/${encodeURIComponent(nearbyCenterType)}/@${nearbyCoordinates},13z`
    : "";

  function findNearbyCenters() {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError("Tu navegador no puede acceder a tu ubicación.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const latitude = coords.latitude.toFixed(3);
        const longitude = coords.longitude.toFixed(3);
        setNearbyCoordinates(`${latitude},${longitude}`);
        setLocating(false);
      },
      ({ code, PERMISSION_DENIED }) => {
        setLocationError(
          code === PERMISSION_DENIED
            ? "El navegador no tiene permiso para acceder a tu ubicación. Puedes buscar por región en el directorio."
            : "No pudimos obtener tu ubicación. Intenta de nuevo o busca por región en el directorio.",
        );
        setLocating(false);
      },
      { timeout: 10000 },
    );
  }

  return (
    <div className="page">
      <PageTitle
        eyebrow="REDES DE APOYO"
        title="Hay opciones para pedir ayuda."
        text="Encuentra orientación y consulta fuentes institucionales. Confirma los horarios y la disponibilidad directamente con cada servicio."
      />
      <Emergency />
      <label className="search-box">
        <Search size={19} />
        <input
          aria-label="Buscar recursos"
          placeholder="Buscar por tipo de violencia, institución o región…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div
        className="directory-filters"
        role="group"
        aria-label="Búsquedas frecuentes"
      >
        {[
          "Acoso escolar",
          "Violencia familiar",
          "Violencia digital",
          "Discriminación",
        ].map((label) => {
          const selected = search === label;
          return (
            <Button
              type="button"
              variant="outline"
              key={label}
              aria-pressed={selected}
              onClick={() => setSearch(selected ? "" : label)}
            >
              {label}
            </Button>
          );
        })}
        <a className="text-link" href="#centros-cercanos">
          Ir al mapa <MapPin size={16} />
        </a>
      </div>
      {error && <Notice tone="error">{error}</Notice>}
      <div className="resource-grid">
        {matchingResources.map((r) => {
          const mapSearch = resourceMapSearches.get(r.id);
          return (
            <article className="panel resource-card" key={r.id} id={r.id}>
              <div className="resource-top">
                <span className="quick-icon sage">
                  <HeartHandshake />
                </span>
                <span className="badge">{r.kind}</span>
              </div>
              <h2>{r.name}</h2>
              <p>{r.description}</p>
              <div className="resource-region">
                <MapPin size={15} />
                {r.region}
              </div>
              <small>
                {r.verified_at
                  ? `Revisión registrada: ${new Date(r.verified_at).toLocaleDateString("es-MX")}`
                  : "Consulta el portal oficial para confirmar los datos vigentes."}
              </small>
              <div className="resource-actions">
                {r.phone && (
                  <Button variant="outline" asChild>
                    <a href={`tel:${r.phone.replace(/[^\d+]/g, "")}`}>
                      <Phone size={16} />
                      {r.phone}
                    </a>
                  </Button>
                )}
                {mapSearch && (
                  <Button variant="outline" asChild>
                    <a
                      href={`https://www.google.com/maps/search/?${new URLSearchParams(
                        {
                          api: "1",
                          query: mapSearch,
                        },
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MapPin size={16} />
                      Buscar en el mapa
                    </a>
                  </Button>
                )}
                {r.url && (
                  <a
                    className="text-link"
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sitio oficial <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {matchingResources.length === 0 && (
        <Notice>No encontramos coincidencias. Prueba otro término.</Notice>
      )}
      <section className="panel nearby-centers" id="centros-cercanos">
        <div>
          <h2>Centros de ayuda cerca de ti</h2>
          <p>Usa tu ubicación aproximada para buscar centros en Google Maps.</p>
        </div>
        <label className="field nearby-center-type">
          Tipo de centro
          <select
            value={nearbyCenterType}
            onChange={(event) => setNearbyCenterType(event.target.value)}
          >
            {nearbyCenterTypes.map(([label, term]) => (
              <option value={term} key={term}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {nearbyUrl ? (
          <Button asChild>
            <a href={nearbyUrl} target="_blank" rel="noopener noreferrer">
              Ver centros cercanos <ExternalLink size={16} />
            </a>
          </Button>
        ) : (
          <Button type="button" onClick={findNearbyCenters} disabled={locating}>
            <MapPin size={16} />
            {locating ? "Buscando ubicación…" : "Usar mi ubicación"}
          </Button>
        )}
        <span className="sr-only" role="status">
          {nearbyUrl ? "Ubicación lista para buscar centros cercanos." : ""}
        </span>
        {locationError && <Notice tone="error">{locationError}</Notice>}
      </section>
      <section className="panel prose">
        <h2>Contacto de Centinela Digital</h2>
        <p>
          {serviceInfo.operator}:{" "}
          <a href={`mailto:${serviceInfo.email}`}>{serviceInfo.email}</a>.
        </p>
        <p>
          {serviceInfo.schedule}. {serviceInfo.timeZone}.
        </p>
        <p>
          Consulta los avances de tu caso con el folio y la clave en el
          seguimiento. No envíes tu contraseña ni tu clave privada por correo.
          El horario de revisión no garantiza una respuesta inmediata; en una
          emergencia llama al 911.
        </p>
      </section>
      <section className="panel">
        <h2>Ayuda para usar Centinela</h2>
        <details>
          <summary>¿Necesito una cuenta para reportar?</summary>
          <p>
            No. Puedes crear un reporte sin cuenta y consultar el seguimiento
            con tu folio y clave privada.
          </p>
        </details>
        <details>
          <summary>¿Mi reporte es una denuncia formal?</summary>
          <p>
            No. Es un registro dentro de la plataforma. Una denuncia formal debe
            presentarse por los canales de la autoridad competente.
          </p>
        </details>
        <details>
          <summary>¿Cómo recupero una clave de seguimiento?</summary>
          <p>
            Por privacidad, una clave anónima perdida no se recupera mediante
            datos personales. Consérvala en un lugar seguro. Los reportes
            identificados vinculados a tu cuenta siguen disponibles en “Mis
            reportes”.
          </p>
        </details>
        <details>
          <summary>¿Puedo hablar por chat?</summary>
          <p>
            No hay atención humana por chat disponible en esta versión. Puedes
            escribir dentro del seguimiento de tu reporte; las respuestas son
            asíncronas. Para una emergencia, llama al 911.
          </p>
        </details>
      </section>
    </div>
  );
}
function Privacy({ terms, demo }: { terms: boolean; demo: boolean }) {
  return (
    <div className="page narrow">
      <PageTitle
        eyebrow="CLARIDAD Y CONFIANZA"
        title={terms ? "Términos de uso" : "Tu privacidad importa."}
        text="Información sobre el alcance del servicio y el tratamiento de los datos."
      />
      <article className="panel prose">
        {demo && (
          <Notice>
            Esta es una demostración académica. Usa exclusivamente información
            ficticia.
          </Notice>
        )}
        <h2>Responsable y contacto</h2>
        <p>
          {serviceInfo.operator} es el equipo responsable de operar esta
          plataforma y atender las solicitudes sobre tus datos. Puedes escribir
          a <a href={`mailto:${serviceInfo.email}`}>{serviceInfo.email}</a>.
        </p>
        <p>
          {serviceInfo.schedule}. {serviceInfo.timeZone}.
        </p>
        <p>
          {serviceInfo.publicAddress
            ? `Domicilio de contacto: ${serviceInfo.publicAddress}.`
            : "El equipo todavía no cuenta con un domicilio institucional o de contacto público. El canal disponible para atención y privacidad es el correo indicado."}
        </p>
        <h2>Alcance de la plataforma</h2>
        <p>
          Centinela Digital permite registrar situaciones y consultar respuestas
          del equipo. No sustituye servicios de emergencia, atención profesional
          ni la presentación de una denuncia ante una autoridad. No garantiza
          tiempos de respuesta ni atención permanente.
        </p>
        <h2>Qué datos se solicitan</h2>
        <p>
          Descripción de los hechos, categorías, contexto, fecha y lugar
          aproximados. El contacto y las evidencias son opcionales. No se
          solicita identificación oficial. No publiques datos de terceros que no
          sean necesarios.
        </p>
        <h2>Anónimo o confidencial</h2>
        <p>
          Un reporte anónimo no se vincula a una cuenta ni requiere nombre o
          contacto. Aun así, el relato, la ubicación o los archivos pueden
          identificarte. Los proveedores de infraestructura pueden procesar
          metadatos técnicos. No se promete anonimato absoluto.
        </p>
        <h2>Acceso y contacto</h2>
        <p>
          El equipo autorizado puede acceder a los casos según su rol y
          asignación. Las notas internas no se muestran a quien reporta. La
          autorización para contacto es independiente de la aceptación de este
          aviso. No se envían avisos externos en esta versión; las novedades se
          consultan dentro del seguimiento.
        </p>
        <h2>Finalidades y proveedores</h2>
        <p>
          Utilizamos la información para registrar tu reporte, revisar la
          situación, documentar su atención y permitirte consultar el
          seguimiento. Si autorizas el contacto, el equipo podrá comunicarse
          contigo sobre tu caso. No se utiliza para publicidad ni se canaliza
          automáticamente a autoridades, escuelas u otras instituciones.
        </p>
        <p>
          Supabase proporciona la base de datos, la autenticación y el
          almacenamiento privado; Vercel aloja la aplicación. Estos proveedores
          pueden procesar datos y metadatos técnicos en su infraestructura,
          incluida infraestructura fuera de México. El acceso del equipo se
          limita por roles y asignaciones.
        </p>
        <h2>Evidencias y copias originales</h2>
        <p>
          Adjuntar evidencias es opcional. Las imágenes JPG y PNG se procesan
          para validar su contenido y retirar metadatos como la ubicación. La
          copia almacenada puede diferir del archivo original; conserva el
          original si necesitas presentarlo ante una autoridad. Los PDF solo se
          aceptan cuando está disponible el análisis de seguridad de archivos.
        </p>
        <h2>Dispositivos compartidos</h2>
        <p>
          La salida rápida abre una página externa e intenta cerrar la sesión.
          No borra el historial, los archivos descargados ni las copias del
          dispositivo. Los borradores se exportan cifrados únicamente cuando tú
          lo solicitas.
        </p>
        <h2>Derechos sobre tus datos</h2>
        <p>
          Para solicitar acceso, rectificación, cancelación u oposición al
          tratamiento de tus datos, revocar tu autorización de contacto o
          solicitar información sobre su conservación, escribe a{" "}
          <a href={`mailto:${serviceInfo.email}`}>{serviceInfo.email}</a>.
          Indica qué deseas solicitar y tu folio si lo tienes, sin enviar tu
          clave privada ni tu contraseña. El equipo acordará contigo una forma
          segura de verificar tu solicitud sin pedir más datos de los
          necesarios.
        </p>
        <h2>Conservación y eliminación</h2>
        <p>
          Los registros se conservan durante la atención y el seguimiento del
          caso. No existe una eliminación automática por plazo. Puedes solicitar
          su revisión o eliminación al correo de privacidad; el equipo debe
          revisar los registros, archivos y respaldos relacionados, así como las
          obligaciones que correspondan, e informarte del resultado. La
          eliminación de un archivo del seguimiento no elimina las copias que
          otras personas hayan descargado.
        </p>
        <h2>Atención y seguimiento</h2>
        <p>
          El equipo revisa los reportes en el horario publicado, valora su
          prioridad y registra las acciones y respuestas en el seguimiento. No
          se promete una respuesta inmediata. La atención de menores requiere
          especial cuidado; no se notificará automáticamente a una escuela o a
          una persona que pudiera estar involucrada. Cualquier canalización debe
          explicarse y documentarse según corresponda al caso.
        </p>
        <h2>Uso responsable</h2>
        <p>
          No compartas tus claves ni accedas a casos ajenos. Las evidencias
          deben corresponder al reporte y no contener programas ejecutables. El
          equipo debe tratar los relatos con respeto y sin juicios.
        </p>
        <Link className="text-link" href="/ayuda">
          Consultar opciones de ayuda <ChevronRight size={16} />
        </Link>
      </article>
    </div>
  );
}
