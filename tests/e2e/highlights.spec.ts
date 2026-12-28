import { expect, test, type Page } from "@playwright/test";

const PLAY = "https://play.google.com/store/apps/details?id=com.repartya.app";

const COPY = {
  es: {
    repartya: ["En producción", "Productos Caseros Jeyma", "Facturación CFDI 4.0 desde la ruta"],
    food: ["En lanzamiento", "Pedidos a domicilio"],
    bots: ["En vivo", "pasan la conversación a una persona"],
    dental: ["En desarrollo", "consultorios dentales"],
  },
  en: {
    repartya: ["In production", "Productos Caseros Jeyma", "CFDI 4.0 invoicing from the route"],
    food: ["Launching", "Food delivery"],
    bots: ["Live", "hands the conversation to a person"],
    dental: ["In development", "dental practices"],
  },
};

async function expectCards(page: Page, lang: keyof typeof COPY) {
  const section = page.locator("#proyectos");
  await expect(section.getByTestId("project-card")).toHaveCount(4);
  for (const [id, texts] of Object.entries(COPY[lang])) {
    const card = section.locator(`[data-project="${id}"]`);
    await card.scrollIntoViewIfNeeded();
    for (const text of texts) await expect(card.getByText(text).first()).toBeVisible();
  }
}

test("los 4 proyectos salen en ES y EN, y Google Play apunta a la app", async ({ page }) => {
  await page.goto("/");
  await expectCards(page, "es");

  const badges = page.getByTestId("play-badge");
  await expect(badges).toHaveCount(2); // hero y bloque de Repartya
  for (const badge of await badges.all()) await expect(badge).toHaveAttribute("href", PLAY);

  await page.getByRole("button", { name: /^EN$/ }).first().click();
  await expectCards(page, "en");
  await expect(page.getByText("Get it on").first()).toBeVisible();
});

test("la propuesta de Productos Meza es privada y lleva a WhatsApp", async ({ page }) => {
  await page.goto("/propuestas/productos-meza");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Repartya");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex.*nofollow/);
  await expect(page.getByTestId("project-card")).toHaveCount(4);
  const ctas = page.getByTestId("cta-whatsapp");
  await expect(ctas).toHaveCount(2);
  for (const cta of await ctas.all())
    await expect(cta).toHaveAttribute("href", /^https:\/\/wa\.me\/526681396431\?text=.+/);
  await expect(page.getByTestId("play-badge").first()).toHaveAttribute("href", PLAY);

  await page.goto("/");
  await expect(page.locator('a[href*="/propuestas"]')).toHaveCount(0);
});
