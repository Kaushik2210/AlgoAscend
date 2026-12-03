import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function register(page: Page, name: string) {
  await page.getByRole("button", { name: "Create an account" }).click();
  await page.getByLabel("Display name").fill(name);
  await page.getByLabel("Email", { exact: true }).fill(`${crypto.randomUUID()}@example.test`);
  await page.getByLabel("Password", { exact: true }).fill("a-long-learning-test-password");
  await page.getByRole("button", { name: "Create account", exact: true }).click();
  await expect(page.getByRole("heading", { name })).toBeVisible();
}

test("two learners can share a contest and see judge-backed standings", async ({ page, browser }) => {
  test.skip(!process.env.DATABASE_URL || !process.env.BETTER_AUTH_SECRET, "Requires a migrated PostgreSQL database.");
  await page.goto("/account");
  await register(page, "Host Learner");
  await page.goto("/practice/contests/shared");
  await page.getByRole("button", { name: "Create shared contest" }).click();
  await expect(page.getByRole("heading", { name: "Waiting for the host" })).toBeVisible();
  const url = page.url();
  const id = new URL(url).pathname.split("/").at(-1);
  const origin = new URL(url).origin;

  const participant = await browser.newContext({ viewport: { width: 375, height: 800 } });
  try {
    const device = await participant.newPage();
    await device.goto(url);
    await device.getByRole("link", { name: "Sign in to join the contest" }).click();
    await register(device, "Guest Learner");
    await device.getByRole("link", { name: "Return to shared contests" }).click();
    await device.getByRole("button", { name: "Join contest" }).click();
    await expect(device.getByRole("heading", { name: "Standings" })).toBeVisible();
    const refused = await device.request.post(`${origin}/api/shared-contests/${id}`, {
      headers: { origin }, data: { action: "start" },
    });
    expect(refused.status()).toBe(403);
    await expect(device.getByRole("button", { name: "Start contest" })).toHaveCount(0);
    await page.getByRole("button", { name: "Start contest" }).click();
    await expect(page.getByRole("heading", { name: "Contest in progress" })).toBeVisible();
    await expect(device.getByRole("heading", { name: "Contest in progress" })).toBeVisible({ timeout: 12_000 });
    expect((await new AxeBuilder({ page: device }).include("main").analyze()).violations).toEqual([]);

    if (process.env.ALGO_LIVE_EXECUTION === "1") {
      await device.getByRole("link", { name: "Open Signal Sum" }).click();
      await device.getByRole("button", { name: "Use plain text editor" }).click();
      await device.getByRole("textbox", { name: "Source code" }).fill("a,b=map(int,input().split())\nprint(a+b)");
      for (const contestScored of [true, false]) {
        const response = device.waitForResponse(result =>
          result.url().endsWith("/api/judge") && result.request().method() === "POST");
        await device.getByRole("button", { name: "Submit code" }).click();
        expect(await (await response).json()).toMatchObject({ verdict: "Accepted", contestScored });
        await expect(device.getByRole("heading", { name: "Accepted", exact: true })).toBeVisible();
      }
      const leaders = page.locator("section").filter({ has: page.getByRole("heading", { name: "Standings" }) });
      await expect(leaders.getByRole("listitem").first()).toContainText("Guest Learner", { timeout: 12_000 });
      await expect(leaders.getByRole("listitem").first()).toContainText("100 points");
      await device.getByRole("link", { name: "Back to contest" }).click();
      await expect(device).toHaveURL(url);
      await device.reload();
      await expect(device.getByText("100 points · Accepted", { exact: true })).toBeVisible();
    }
  } finally {
    await participant.close();
  }
});
