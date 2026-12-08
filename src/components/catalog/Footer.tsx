import Image from "next/image";
import Link from "next/link";
import { CATERING_SOLICITUD_PATH } from "@/lib/constants/links";

/** `external` abre en pestaña nueva; hoy ningún enlace del menú lo necesita. */
const NAV_LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: "inicio", href: "/#inicio" },
  { label: "tiendas", href: "/#tiendas" },
  { label: "workclub", href: "/workclub" },
  // Interno: el formulario de JotForm va embebido en esa pagina.
  { label: "catering", href: CATERING_SOLICITUD_PATH },
  { label: "nosotros", href: "/#nosotros" },
];

const STORES = [
  { label: "las mercedes", href: "https://lasmercedes.socadocafe.com" },
  { label: "la trinidad", href: "https://latrinidad.socadocafe.com" },
  { label: "el rosal", href: "https://elrosal.socadocafe.com" },
  { label: "BNC la castellana", href: "https://tienda.socadocafe.com/torrebnc/" },
];

export function Footer() {
  return (
    <footer id="contacto" className="bg-azul-socado text-ivory">
      <div className="section-shell py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {/* Left — logo + social/contact */}
          <div className="flex flex-col items-start gap-6">
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              <Image
                src="/icons/logo_white.svg"
                alt="Socado Café"
                width={150}
                height={100}
                className="h-12 w-auto"
              />
            </Link>
            <div className="flex flex-col gap-2.5 font-outfit text-sm text-ivory/70">
              <a
                href="https://instagram.com/socadocafe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-ivory"
              >
                <Image
                  src="/icons/instagram.svg"
                  alt="Instagram"
                  width={30}
                  height={30}
                  className="h-6 w-6 shrink-0"
                />
                @socadocafe
              </a>
            </div>
          </div>

          {/* Right — navigation + stores */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 md:ml-auto">
            <div className="flex flex-col gap-3">
              <h4 className="font-raleway text-sm text-ivory/85 lowercase">
                navegación
              </h4>
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-raleway text-ivory/50 transition-colors duration-200 hover:text-celeste-socado"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="font-raleway text-ivory/50 transition-colors duration-200 hover:text-celeste-socado"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-raleway text-sm text-ivory/85 lowercase">
                pide aquí
              </h4>
              <ul className="flex flex-col gap-2.5">
                {STORES.map((store) => (
                  <li key={store.href}>
                    <a
                      href={store.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-raleway text-ivory/50 transition-colors duration-200 hover:text-terra"
                    >
                      {store.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar — micro legal row */}
      <div className="border-t border-ivory/10">
        <div className="section-shell flex flex-col gap-1.5 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="font-outfit text-[11px] lowercase tracking-[0.2em] text-ivory/40">
            &copy; {new Date().getFullYear()} Socado Café. todos los derechos reservados.
          </p>
          {/*
            Sin `lowercase`, a diferencia de la línea de copyright: el RIF es un
            identificador fiscal y debe conservar la "J" en mayúscula.
          */}
          <p className=" text-[14px] tracking-[0.2em] text-ivory/40">
            <span className="font-raleway">RIF: </span> <span className="lowercase font-inter">J413179407</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
