import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home links and lab headings keep their visible context for assistive technology", async ({page}) => {
  await page.goto("/");
  const icon = page.locator('link[rel="icon"]').first();
  await expect(icon).toHaveAttribute("href", /icon/);
  expect((await page.request.get(await icon.evaluate(link => (link as HTMLLinkElement).href))).ok()).toBe(true);
  for (const path of ["/","/lab"]) {
    await page.goto(path);
    const audit = await new AxeBuilder({page}).include("main").analyze();
    expect(audit.violations, path).toEqual([]);
  }
});

test("the homepage lets a learner reason through binary search and change the target", async ({page}) => {
  await page.goto("/");
  const demo = page.getByRole("region", {name:"Binary search"});
  const target = demo.getByRole("combobox", {name:"Target"});
  await expect(target).toHaveValue("67");
  await demo.getByRole("button", {name:"Left"}).press("Enter");
  await expect(demo.getByRole("status")).toContainText("38 is smaller than 67");
  await demo.getByRole("button", {name:"Right"}).click();
  await expect(demo.getByRole("status")).toContainText("38 is too small. Keep the right half.");
  await demo.getByRole("button", {name:"Match"}).click();
  await expect(demo.getByRole("status")).toContainText("earlier");
  await demo.getByRole("button", {name:"Right"}).click();
  await expect(demo.getByRole("status")).toContainText("First match found at index 6.");
  await target.selectOption("40");
  await expect(demo.getByRole("status")).toContainText("38");
  await demo.getByRole("button", {name:"Right"}).click();
  await demo.getByRole("button", {name:"Left"}).click();
  await demo.getByRole("button", {name:"Left"}).click();
  await expect(demo.getByRole("status")).toContainText("absent");
  await demo.getByRole("button", {name:"Restart trace"}).click();
  await expect(target).toHaveValue("40");
  await expect(demo.getByRole("status")).toContainText("whole sorted array");
});
