import type { Metadata } from "next";
import Image from "next/image";
import { dictionaries } from "@/lib/i18n";
import RepartyaShowcase from "@/components/repartya-showcase";
import ProjectCards from "@/components/project-cards";
import BotsShowcase from "@/components/bots-showcase";
import PlayBadge from "@/components/play-badge";

// Pagina privada para un prospecto: fuera de buscadores, sin enlace desde la nav.
export const metadata: Metadata = {
  title: "Propuesta para Productos Meza | Jeshua Software",
  description: "Lo que Jeshua Software puede hacer por Productos Meza.",
  robots: { index: false, follow: false },
};

const WHATSAPP_MEZA =
  "https://wa.me/526681396431?text=" +
  encodeURIComponent("Hola Josué, vi la propuesta para Productos Meza y quiero platicar.");

const SERVICES = [
  {
    t: "Software a la medida",
    d: "Sistemas web para lo que hoy se resuelve en Excel, en papel o por mensajes: sucursales, almacén, reparto o administración.",
  },
  {
    t: "Integraciones con sus sistemas",
    d: "Conectamos su ERP, contabilidad y facturación para que la información no se capture dos veces. El alcance se define revisando lo que hoy usan.",
  },
  {
    t: "Bots de WhatsApp con IA",
    d: "Atienden a sus clientes con la información de su negocio, registran prospectos y pasan la conversación a una persona.",
  },
  { t: "Apps móviles", d: "Apps para su equipo en campo, en bodega o en tienda." },
  { t: "Tiendas en línea", d: "Catálogo y pedidos en línea para sus clientes." },
  { t: "Reportes", d: "Tableros y reportes con los datos de su operación, armados a su medida." },
];

const PHOTOS = [
  { src: "meza-carne", alt: "Carne y cortes de Productos Meza" },
  { src: "meza-menudo", alt: "Menudo de Productos Meza" },
  { src: "meza-tamales", alt: "Tamales de Productos Meza" },
];

const APP = ["hoy", "ruta", "vender", "catalogo", "carga", "cobro-venta", "ticket", "cobrar"].map(
  (n) => `propuestas/app-${n}`,
);

const PANEL = [
  { src: "web-pedidos", w: 1440, h: 900, t: "Pedidos del día" },
  { src: "web-recorrido", w: 1440, h: 900, t: "Recorrido GPS de un vendedor" },
  { src: "web-cobranza", w: 1191, h: 725, t: "Quién debe y cuánto" },
  { src: "web-productos", w: 1440, h: 900, t: "Catálogo y existencias" },
];

function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_MEZA}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="cta-whatsapp"
      className="inline-flex items-center rounded-[11px] btn-primary px-7 py-4 text-base font-bold leading-none"
    >
      Escríbeme por WhatsApp →
    </a>
  );
}

export default function PropuestaMeza() {
  const t = dictionaries.es;
  return (
    <>
      <header className="bg-accent py-4">
        <div className="mx-auto max-w-[1100px] px-5">
          <Image src="/images/jeshua-logo-white.png" alt="Jeshua Software" width={2119} height={390} className="h-9 w-auto" />
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-[1100px] px-5 py-16 md:py-24">
          <div className="text-[13px] font-extrabold uppercase tracking-[0.09em] text-accent">
            Propuesta para Productos Meza · Los Mochis, Sinaloa
          </div>
          <h1 className="mt-4 max-w-[22ch] text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-navy md:text-[50px]">
            Para su venta en ruta, Repartya. Para lo demás de sistemas, aquí estamos.
          </h1>
          <p className="mt-5 max-w-[64ch] text-[18px] font-medium leading-relaxed text-muted">
            Antonio, soy Josué, de Jeshua Software, en Los Mochis. Hacemos software a la medida, integraciones,
            bots con IA y apps móviles, y tenemos nuestro propio sistema para distribuidoras con venta en ruta:
            Repartya. Quedo a sus órdenes para lo que ocupen de sistemas.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton />
            <PlayBadge small={t.playSmall} label={t.playAlt} />
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {PHOTOS.map((p) => (
              <Image
                key={p.src}
                src={`/images/propuestas/${p.src}.webp`}
                alt={p.alt}
                width={800}
                height={297}
                className="w-full rounded-2xl border border-line"
              />
            ))}
          </div>
          <p className="mt-3 text-[13px] font-medium text-faint">
            Fotografías de productosmeza.com.mx, usadas solo en esta propuesta.
          </p>
        </section>

        <section className="bg-surface py-16 md:py-20">
          <div className="mx-auto max-w-[1100px] px-5">
            <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-navy md:text-[36px]">
              Qué podemos hacer por Productos Meza
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <div key={s.t} className="card-shadow rounded-[14px] border border-line bg-white px-6 py-6">
                  <h3 className="text-lg font-extrabold text-navy">{s.t}</h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-muted">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1100px] px-5 py-16 md:py-20">
          <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-navy md:text-[36px]">
            Para su venta en ruta
          </h2>
          <p className="mb-8 mt-3 text-base font-medium text-muted">Las capturas usan datos de demostración.</p>
          <RepartyaShowcase t={t} shots={APP} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PANEL.map((p) => (
              <figure key={p.src}>
                <Image
                  src={`/images/propuestas/${p.src}.webp`}
                  alt={p.t}
                  width={p.w}
                  height={p.h}
                  className="w-full rounded-2xl border border-line"
                />
                <figcaption className="mt-2 text-[15px] font-semibold text-muted">{p.t}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="bg-surface py-16 md:py-20">
          <div className="mx-auto max-w-[1100px] px-5">
            <h2 className="mb-8 text-[28px] font-extrabold tracking-[-0.02em] text-navy md:text-[36px]">
              Otros productos que hemos construido
            </h2>
            <BotsShowcase t={t} />
            <div className="mt-6">
              <ProjectCards t={t} />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-16 text-center md:py-24">
          <h2 className="mx-auto max-w-[24ch] text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-navy md:text-[40px]">
            Platiquemos de lo que ocupa su operación
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-[17px] font-medium text-muted">
            Les muestro Repartya funcionando y revisamos qué más se puede conectar o construir. La cotización es a la
            medida.
          </p>
          <div className="mt-8">
            <WhatsAppButton />
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-8 text-center text-[13px] font-medium text-faint">
        {t.footLegalName}
      </footer>
    </>
  );
}
