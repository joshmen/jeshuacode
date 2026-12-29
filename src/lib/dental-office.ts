// Configuración de la landing de Dental Office. La usa también next.config.ts,
// por eso no importa nada con alias.

/**
 * Logo elegido: B2, monograma DO donde la O es un diente. El favicon usa una versión
 * más gruesa (favicon-b2.svg), copiada en src/app/dental-office/icon.svg para que
 * Next la sirva. La prueba e2e falla si no coinciden.
 */
export const DENTAL_LOGO = "b2";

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
