import { expect, test, type Locator, type Page } from "@playwright/test";

const PLAY = "https://play.google.com/store/apps/details?id=com.repartya.app";
const SIGNUP = "https://admin.jeshuasoftware.com/signup";
const MEZA = "/propuestas/productos-meza";

const COPY = {
  es: {
    repartya: ["Repartya", "En producción", "Productos Caseros Jeyma", "al activarla por empresa, desde la app del vendedor"],
    bots: ["Bots con IA", "En vivo", "Bandeja de conversaciones", "14 días gratis, sin tarjeta"],
    food: ["Repartya Food", "En lanzamiento", "Pedidos a domicilio en Los Mochis"],
    dental: ["Dental Office", "En desarrollo", "Odontograma y planes de tratamiento"],
  },
  en: {
    repartya: ["Repartya", "In production", "Productos Caseros Jeyma", "once enabled per company, from the rep's app"],
    bots: ["AI bots", "Live", "Conversation inbox", "14 days free, no card required"],
    food: ["Repartya Food", "Launching", "Food delivery in Los Mochis"],
    dental: ["Dental Office", "In development", "Odontogram and treatment plans"],
  },
};

/** El elemento se ve de verdad: ni el ni sus contenedores animados quedaron en opacity 0. */
async function expectOpaque(locator: Locator) {
  await expect
    .poll(() =>
      locator.evaluate((el) => {
        let opacity = 1;
        for (let n: Element | null = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
        return opacity;
      }),
    )
    .toBeGreaterThan(0.99);
}

/** Todas las imagenes de la pagina cargan (un 404 deja naturalWidth en 0). */
async function expectImages(page: Page) {
  const images = page.locator("main img");
  expect(await images.count()).toBeGreaterThan(5);
  for (const img of await images.all()) {
    // el telefono del hero va oculto en pantallas chicas y entonces no se descarga
    if (!(await img.isVisible())) continue;
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), {
        message: (await img.getAttribute("src")) ?? "",
      })
      .toBeGreaterThan(0);
  }
}

async function expectPlayLinks(page: Page, count: number) {
  const badges = page.getByTestId("play-badge");
  await expect(badges).toHaveCount(count);
  for (const badge of await badges.all()) await expect(badge).toHaveAttribute("href", PLAY);
}

async function expectCards(page: Page, lang: keyof typeof COPY) {
  const section = page.locator("#proyectos");
  await expect(section.getByTestId("project-card")).toHaveCount(4);
  for (const [id, [name, ...texts]] of Object.entries(COPY[lang])) {
    const card = section.locator(`[data-project="${id}"]`);
    await card.scrollIntoViewIfNeeded();
    await expectOpaque(card);
    await expect(card.getByRole("heading", { level: 3 })).toHaveText(name);
    for (const text of texts) await expect(card.getByText(text).first()).toBeVisible();
  }
  await expect(section.getByRole("link", { name: /Conoce Repartya|Explore Repartya/ })).toHaveAttribute(
    "href",
    "https://repartya.com",
  );
  await expect(section.locator('[data-project="food"] a')).toHaveAttribute("href", "https://repartyafood.com");
  await expect(section.getByTestId("cta-signup")).toHaveAttribute("href", SIGNUP);
  await expect(section.locator('[data-project="dental"] a')).toHaveAttribute("href", "/dental-office");
}

test("portada: proyectos, ligas e imagenes en ES y EN", async ({ page }) => {
  await page.goto("/");
  await expectCards(page, "es");
  await expectPlayLinks(page, 2); // hero y bloque de Repartya
  await expect(page.getByText("El chat de esta página es nuestro bot")).toBeVisible();
  await expectImages(page);

  await page.getByRole("button", { name: /^EN$/ }).first().click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expectCards(page, "en");
  await expectPlayLinks(page, 2);
  await expect(page.getByRole("link", { name: /^Get it on Google Play/ })).toHaveCount(2);
  // ningun texto alternativo de las capturas se queda en espanol
  const alts = await page.locator('main img[src*="/repartya"], main img[src*="/bots/"]').all();
  expect(alts.length).toBeGreaterThan(5);
  for (const img of alts) expect(await img.getAttribute("alt")).not.toMatch(/[áéíóúñ]|Panel de|App de/);
});

test("la propuesta de Productos Meza no se indexa ni se enlaza, y lleva a WhatsApp", async ({ page, request }) => {
  await page.goto(MEZA);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Para su venta en ruta, Repartya. Para lo demás de sistemas, aquí estamos.",
  );
  const robots = await page.locator('meta[name="robots"]').getAttribute("content");
  expect(robots?.split(",").map((d) => d.trim()).sort()).toEqual(["nofollow", "noindex"]);

  await expect(page.getByTestId("project-card")).toHaveCount(4);
  await expectPlayLinks(page, 2);
  await expect(page.getByTestId("cta-signup")).toHaveAttribute("href", SIGNUP);
  await expect(page.getByText("El chat de esta página es nuestro bot")).toHaveCount(0);
  await expect(page.locator('img[src*="meza-"]')).toHaveCount(0);
  await expectImages(page);

  const ctas = page.getByTestId("cta-whatsapp");
  await expect(ctas).toHaveCount(2);
  for (const cta of await ctas.all()) {
    const url = new URL((await cta.getAttribute("href"))!);
    expect(url.origin + url.pathname).toBe("https://wa.me/526681396431");
    expect(url.searchParams.get("text")).toBe("Hola, Josué. Vi la propuesta para Productos Meza y quiero platicar.");
  }

  const sitemap = await request.get("/sitemap.xml");
  if (sitemap.ok()) expect(await sitemap.text()).not.toContain("/propuestas");

  await page.goto("/");
  await expect(page.locator('a[href*="/propuestas"]')).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("header button[aria-label], nav button[aria-label]").last().click();
  await expect(page.getByRole("link", { name: "Precios" }).first()).toBeVisible();
  await expect(page.locator('a[href*="/propuestas"]')).toHaveCount(0);
});
