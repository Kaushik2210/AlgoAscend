import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("account sign-up, sign-out, and sign-in work across browser sessions", async ({ page, browser }) => {
  test.skip(!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET, "Requires a migrated PostgreSQL database.");
  await page.setViewportSize({ width: 375, height: 800 });
  const email = `learner-${crypto.randomUUID()}@example.test`;
  const password = "a-long-learning-test-password";
  await page.goto("/account");
  await page.getByRole("button", { name: "Create an account" }).click();
  await page.getByLabel("Display name").fill("Casey");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Create account", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Casey" })).toBeVisible();
  expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);

  const other = await browser.newContext({ baseURL: new URL(page.url()).origin });
  try {
    const device = await other.newPage();
    await device.goto("/account");
    await device.getByLabel("Email", { exact: true }).fill(email);
    await device.getByLabel("Password", { exact: true }).fill(password);
    await device.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(device.getByRole("heading", { name: "Casey" })).toBeVisible();
    await page.getByRole("button", { name: "Sign out", exact: true }).click();
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
    await device.reload();
    await expect(device.getByRole("heading", { name: "Casey" })).toBeVisible();
  } finally {
    await other.close();
  }
});
