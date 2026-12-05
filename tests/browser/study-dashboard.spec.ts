import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guest activity appears on the dashboard and daily practice stays available", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto("/learn/input-output");
  await page.getByRole("radio", { name: "3", exact: true }).check();
  await page.getByRole("button", { name: "Check prediction" }).click();
  await expect(page.getByText("Lesson complete", { exact: true })).toBeVisible();
  await page.goto("/learn/progress");
  await expect(page.getByText(/^1 \/ \d+$/)).toBeVisible();
  await expect(page.getByText("1 completed, 0 solved, 1 reviewed")).toBeAttached();
  await page.getByLabel("Show points and milestones").check();
  await expect(page.getByText("Level 1 · 10 XP")).toBeVisible();
  expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
  await page.goto("/practice");
  const daily = page.getByRole("link", { name: "Open daily problem" });
  await expect(daily).toHaveAttribute("href", /^\/practice\/.+/);
  const href = await daily.getAttribute("href");
  await page.reload();
  await expect(daily).toHaveAttribute("href", href!);
  await page.goto("/practice/signal-sum");
  await page.getByRole("button", {name:"Reveal a hint"}).click();
  await page.goto("/learn/progress");
  await expect(page.getByText("1 hint revealed in this browser.")).toBeVisible();
});
