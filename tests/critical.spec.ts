import { test, expect } from "@playwright/test";

test("accueil : logo, CTA et navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: /ogep/i }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /devis/i }).first()).toBeVisible();
});

test("devis : présélection du service et validation", async ({ page }) => {
  await page.goto("/devis?prestation=debarras");
  await page.getByRole("button", { name: /continuer/i }).click();
  await expect(page.getByRole("alert").first()).toBeVisible();
});

test("pages clés répondent 200", async ({ request }) => {
  for (const p of ["/", "/prestations", "/realisations", "/zones-intervention", "/avis", "/contact", "/mentions-legales"]) {
    expect((await request.get(p)).status(), p).toBe(200);
  }
});

test("admin non indexé", async ({ request }) => {
  const r = await (await request.get("/robots.txt")).text();
  expect(r).toContain("/admin");
});
