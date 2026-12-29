import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { POST } from "../../src/app/api/lead/route";
import { DENTAL_LOGO } from "../../src/lib/dental-office";

async function scrollAll(page: Page) {
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(80);
  }
}

async function expectImagesLoaded(page: Page) {
  await scrollAll(page);
  await expect
    .poll(() => page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src)))
    .toEqual([]);
}

async function fillForm(page: Page) {
  const form = page.getByTestId("waitlist-form");
  await form.getByLabel("Nombre", { exact: true }).fill("Persona de Prueba");
  await form.getByLabel("Correo").fill("prueba@ejemplo.test");
  await form.getByLabel("Nombre del consultorio").fill("Consultorio Demo");
  await form.getByLabel("Ciudad").fill("Culiacán");
  await form.getByLabel("Número de sillones o doctores").fill("3");
}

test("landing de Dental Office en ES y EN, con logo y sin precios", async ({ page }) => {
  await page.goto("/dental-office");
  await expect(page).toHaveTitle("Dental Office | Software para consultorios dentales");
  await expect(page.getByTestId("dental-logo")).toHaveAttribute("src", `/images/dental-office/logo-${DENTAL_LOGO}.svg`);
  await expect(page.getByText("En desarrollo, acceso anticipado")).toBeVisible();
  await expect(page.getByTestId("dental-feature")).toHaveCount(8);
  await expect(page.getByTestId("dental-cfdi")).toContainText("Próximamente");
  await expectImagesLoaded(page);
  expect(await page.locator("body").innerText()).not.toMatch(/[—–$]/);

  await page.getByRole("button", { name: "en", exact: true }).click();
  await expect(page.getByText("In development, early access")).toBeVisible();
  await expect(page.getByTestId("dental-cfdi")).toContainText("Coming soon");
  await expect(page.getByRole("heading", { name: "Request early access" })).toBeVisible();
  expect(await page.locator("body").innerText()).not.toMatch(/[—–$]/);
});

test("la lista de espera valida y envía con origen dental-office", async ({ page }) => {
  const sent: Record<string, unknown>[] = [];
  let status = 500;
  await page.route("**/api/lead", async (route) => {
    sent.push(route.request().postDataJSON());
    await route.fulfill({ status, json: { ok: status === 200 } });
  });
  await page.goto("/dental-office");
  const submit = page.getByRole("button", { name: "Quiero acceso anticipado" });

  await submit.click();
  expect(await page.getByLabel("Correo").evaluate((i: HTMLInputElement) => i.validity.valueMissing)).toBe(true);
  expect(sent).toHaveLength(0);

  await fillForm(page);
  await submit.click();
  await expect(page.locator("form [role=alert]")).toContainText("No pudimos enviar");

  status = 200;
  await submit.click();
  await expect(page.getByRole("status")).toContainText("lista de espera");
  expect(sent[1]).toMatchObject({
    origin: "dental-office",
    name: "Persona de Prueba",
    email: "prueba@ejemplo.test",
    company: "Consultorio Demo",
    city: "Culiacán",
    chairs: "3",
    website: "",
  });
});

test("la tarjeta de la portada lleva a la landing", async ({ page }) => {
  await page.goto("/");
  const link = page.locator('[data-project="dental"]').getByRole("link", { name: "Conócelo" });
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/dental-office$/);
});

test("en el dominio propio la raíz es Dental Office; en el de Jeshua no cambia", async ({ request }) => {
  for (const host of ["dental-office.com.mx", "www.dental-office.com.mx"]) {
    const html = await (await request.get("/", { headers: { Host: host } })).text();
    expect(html).toContain("<title>Dental Office | Software para consultorios dentales</title>");
    expect(html).toContain('<link rel="canonical" href="https://dental-office.com.mx"/>');
    expect(html).toContain('property="og:image" content="https://dental-office.com.mx/images/dental-office/og.png"');
    expect(html).toContain("/dental-office/icon.svg");
    expect(html).not.toMatch(/rel="icon" href="\/icon\.png/);
  }
  const headers = { Host: "dental-office.com.mx" };
  expect(await (await request.get("/robots.txt", { headers })).text()).toContain(
    "Sitemap: https://dental-office.com.mx/sitemap.xml",
  );
  expect(await (await request.get("/sitemap.xml", { headers })).text()).toContain(
    "<loc>https://dental-office.com.mx/</loc>",
  );
  expect(await (await request.get("/")).text()).toContain("<title>Jeshua Software");
});

test("el favicon corresponde al logo elegido", () => {
  expect(DENTAL_LOGO).toBe("b2");
  expect(readFileSync("src/app/dental-office/icon.svg", "utf8")).toBe(
    readFileSync(`public/images/dental-office/favicon-${DENTAL_LOGO}.svg`, "utf8"),
  );
});

// El endpoint real, con Telegram simulado: no sale ninguna notificación.
test("el lead llega a Telegram con el origen correcto", async () => {
  const env = { ...process.env };
  const realFetch = globalThis.fetch;
  const calls: { url: string; text: string }[] = [];
  process.env.TELEGRAM_BOT_TOKEN = "token-de-prueba";
  process.env.TELEGRAM_CHAT_ID = "1";
  delete process.env.META_CAPI_TOKEN;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), text: JSON.parse(String(init?.body)).text });
    return new Response("{}");
  };
  const post = (body: object, ip: string) =>
    POST(
      new Request("http://localhost/api/lead", {
        method: "POST",
        headers: { "x-forwarded-for": ip },
        body: JSON.stringify(body),
      }),
    );
  const lead = {
    origin: "dental-office",
    name: "Persona de Prueba",
    email: "persona_prueba@ejemplo.test",
    company: "Consultorio Demo",
    city: "Culiacán",
    chairs: "3",
    phone: "6670000000",
    elapsed_ms: 9000,
  };
  try {
    expect((await post(lead, "10.0.0.1")).status).toBe(200);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toContain("api.telegram.org");
    expect(calls[0].text).toContain("*Origen:* dental-office");
    expect(calls[0].text).toContain("persona\\_prueba@ejemplo.test");
    expect(calls[0].text).toContain("Ciudad: Culiacán");
    expect(calls[0].text).toContain("Sillones o doctores: 3");
    expect(calls[0].text).toContain("Teléfono: 6670000000");

    expect((await post({ ...lead, city: "" }, "10.0.0.2")).status).toBe(400);
    expect((await post({ ...lead, website: "spam" }, "10.0.0.3")).status).toBe(200);
    expect((await post({ ...lead, elapsed_ms: 100 }, "10.0.0.4")).status).toBe(200);
    expect(calls).toHaveLength(1);
  } finally {
    globalThis.fetch = realFetch;
    process.env = env;
  }
});
