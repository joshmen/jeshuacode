// Configuración de la landing de Dental Office. La usa también next.config.ts,
// por eso no importa nada con alias.

/**
 * Logo elegido: "a" (diente), "b" (monograma DO) o "c" (diente en la agenda).
 * Al cambiarlo, copiar también public/images/dental-office/mark-X.svg a
 * src/app/dental-office/icon.svg (favicon). La prueba e2e falla si no coinciden.
 */
export const DENTAL_LOGO: "a" | "b" | "c" = "a";

const img = "/images/dental-office";
export const DENTAL_LOGO_SRC = `${img}/logo-${DENTAL_LOGO}.svg`;
export const DENTAL_LOGO_DARK_SRC = `${img}/logo-${DENTAL_LOGO}-dark.svg`;
export const DENTAL_MARK_SRC = `${img}/mark-${DENTAL_LOGO}.svg`;

const DEFAULT_HOSTS = "dental-office.com.mx,www.dental-office.com.mx";

/** Dominios propios. El primero es el canónico. */
export function dentalHosts(): string[] {
  return (process.env.DENTAL_OFFICE_HOSTS || DEFAULT_HOSTS)
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
}

export function dentalUrl(): string {
  return `https://${dentalHosts()[0]}`;
}
