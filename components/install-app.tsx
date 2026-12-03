"use client";

import { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";
import { Button } from "./ui";

interface InstallPrompt extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallApp({ visible }: { visible: boolean }) {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)");
    const appleNavigator = navigator as Navigator & { standalone?: boolean };
    const updateDisplayMode = () =>
      setInstalled(standalone.matches || appleNavigator.standalone === true);
    const capturePrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const completeInstallation = () => {
      setInstalled(true);
      setPrompt(null);
    };

    updateDisplayMode();
    standalone.addEventListener("change", updateDisplayMode);
    window.addEventListener("beforeinstallprompt", capturePrompt);
    window.addEventListener("appinstalled", completeInstallation);
    return () => {
      standalone.removeEventListener("change", updateDisplayMode);
      window.removeEventListener("beforeinstallprompt", capturePrompt);
      window.removeEventListener("appinstalled", completeInstallation);
    };
  }, []);

  async function install() {
    if (!prompt) return;
    setPrompt(null);
    try {
      const { outcome } = await prompt.prompt();
      if (outcome === "accepted") setInstalled(true);
    } catch {
      // The browser's manual installation steps remain available.
    }
  }

  if (!visible) return null;

  return (
    <div className="page narrow install-page">
      <header className="page-title">
        <h1>Instala Centinela Digital</h1>
        <p>Abre Centinela desde la pantalla de inicio de tu teléfono.</p>
      </header>
      <div className="panel install-summary">
        <span className="quick-icon sage" aria-hidden="true">
          <Smartphone />
        </span>
        <div>
          <h2>Centinela Digital</h2>
          <p>La app requiere conexión a internet.</p>
          {installed && <p role="status">La app está instalada.</p>}
        </div>
        {prompt && !installed && (
          <Button type="button" onClick={install}>
            <Download size={17} /> Instalar la app
          </Button>
        )}
      </div>
      {!installed && (
        <div className="two-grid install-options">
          <section className="panel">
            <h2>Android</h2>
            <p>
              Abre esta página en Chrome, toca el menú de tres puntos y elige{" "}
              <strong>Instalar aplicación</strong> o{" "}
              <strong>Agregar a la pantalla principal</strong>.
            </p>
          </section>
          <section className="panel">
            <h2>iPhone</h2>
            <p>
              Abre esta página en Safari, toca <strong>Compartir</strong> y
              elige <strong>Añadir a pantalla de inicio</strong>.
            </p>
          </section>
        </div>
      )}
      <p className="install-privacy">
        El icono de Centinela queda visible. Si compartes tu teléfono, puedes
        seguir usando la versión web.
      </p>
    </div>
  );
}
