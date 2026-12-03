import { expect, test } from "@playwright/test";

test("completions follow an account across devices while guest progress stays private", async ({ page, browser }) => {
  test.skip(!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET, "Requires a migrated PostgreSQL database.");
  const email = `sync-${crypto.randomUUID()}@example.test`;
  const password = "a-long-learning-test-password";
  await page.goto("/account");
  await page.getByRole("button", { name: "Create an account" }).click();
  await page.getByLabel("Display name").fill("River");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Create account", exact: true }).click();
  await expect(page.getByText("Progress synced.", { exact: true })).toBeVisible();

  const another = await browser.newContext({ baseURL: new URL(page.url()).origin });
  try {
    const device = await another.newPage();
    await device.goto("/account");
    await device.getByLabel("Email", { exact: true }).fill(email);
    await device.getByLabel("Password", { exact: true }).fill(password);
    await device.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(device.getByText("Progress synced.", { exact: true })).toBeVisible();

    await page.goto("/learn/input-output");
    const uploaded = page.waitForResponse(response =>
      response.url().endsWith("/api/progress") && response.request().method() === "POST");
    await page.getByRole("radio", { name: "3", exact: true }).check();
    await page.getByRole("button", { name: "Check prediction" }).click();
    expect((await uploaded).ok()).toBe(true);
    await device.goto("/learn");
    await expect(device.getByText(/^1 of \d+ published lessons complete\.$/)).toBeVisible();

    await device.goto("/account");
    await device.getByRole("button", { name: "Sign out" }).click();
    await expect(device.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
    await device.goto("/learn");
    await expect(device.getByText(/^0 of \d+ published lessons complete\.$/)).toBeVisible();
    await page.goto("/learn");
    await expect(page.getByText(/^1 of \d+ published lessons complete\.$/)).toBeVisible();
  } finally {
    await another.close();
  }
});
