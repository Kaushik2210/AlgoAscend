import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a guest can resume a round, time out, and upsolve on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.goto("/practice/contests");
  const timer = page.getByRole("timer", { name: "Time remaining" });
  await expect(timer).toHaveText("25:00");
  await page.getByRole("button", { name: "Start 25-minute round" }).click();
  await expect(page.getByRole("heading", { name: "Your round" })).toBeFocused();
  const link = page.getByRole("link", { name: "Open Signal Sum" });
  await expect(link).toBeVisible();
  const url = await link.getAttribute("href");
  await expect(link).toHaveAttribute("href", /\/practice\/signal-sum\?round=/);
  await page.clock.fastForward(60_000);
  await page.reload();
  await expect(timer).toHaveText(/23:\d\d|24:00/);
  await expect(link).toHaveAttribute("href", url!);
  await link.click();
  await expect(page.getByRole("heading", { name: "Progressive hints" })).toHaveCount(0);
  await page.getByRole("link", { name: "Back to contest" }).click();
  expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
  await link.focus();
  await page.clock.fastForward(25 * 60_000);
  await expect(timer).toHaveText("00:00");
  await expect(page.getByRole("status").filter({ hasText: "Time is up." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Upsolve the challenges" })).toBeVisible();
  const review = page.getByRole("link", { name: "Review Signal Sum" });
  await expect(review).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Progressive hints" })).toBeVisible();
});

test("a real accepted contest submission scores once across reloads", async ({ page }) => {
  test.skip(process.env.ALGO_LIVE_EXECUTION !== "1", "Requires a configured execution service.");
  await page.goto("/practice/contests");
  await page.getByRole("button", { name: "Start 25-minute round" }).click();
  await page.getByRole("link", { name: "Open Signal Sum" }).click();
  await page.getByRole("button", { name: "Use plain text editor" }).click();
  await page.getByRole("textbox", { name: "Source code" }).fill("a,b=map(int,input().split())\nprint(a+b)");
  for (let submission = 0; submission < 2; submission++) {
    const response = page.waitForResponse(result =>
      result.url().endsWith("/api/judge") && result.request().method() === "POST");
    await page.getByRole("button", { name: "Submit code" }).click();
    expect(await (await response).json()).toMatchObject({ verdict: "Accepted" });
    await expect(page.getByRole("heading", { name: "Accepted", exact: true })).toBeVisible({ timeout: 20_000 });
  }
  const score = page.getByText("100 / 600 points", { exact: true });
  await page.getByRole("link", { name: "Back to contest" }).click();
  await expect(page).toHaveURL(/\/practice\/contests$/);
  await expect(score).toBeVisible();
  await page.reload();
  await expect(score).toBeVisible();
  await expect(page.getByText("100 points · Accepted", { exact: true })).toBeVisible();
});

test("a guest can choose and resume an interview round", async ({ page }) => {
  await page.goto("/practice/contests");
  await page.getByRole("combobox", { name: "Next round format" }).selectOption("interview-round");
  await page.getByRole("button", { name: "Start 35-minute round" }).click();
  await expect(page.getByRole("link", { name: "Open Measure retained water along a canal" })).toBeVisible();
  await page.reload();
  await page.getByRole("link", { name: "Open Measure retained water along a canal" }).click();
  await expect(page.getByRole("link", { name: "Back to contest" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Progressive hints" })).toHaveCount(0);
});
