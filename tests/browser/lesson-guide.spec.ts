import { expect, test } from "@playwright/test";

test("a missed prediction offers a route to the example and a clean retry", async ({page}) => {
  await page.goto("/learn/binary-search");
  const guide = page.getByRole("navigation", {name:"Lesson guide"});
  await guide.getByRole("link", {name:"Predict"}).press("Enter");
  await expect(page.locator("#prediction")).toBeFocused();
  const check = page.getByRole("button", {name:"Check prediction"});
  await page.getByRole("radio",{name:"Only to the left"}).check();
  await check.click();
  await expect(page.getByText(/Every iteration excludes the midpoint/).filter({visible:true})).toBeVisible();
  await expect(check).toBeDisabled();
  await page.getByRole("link",{name:"Test it in the trace"}).click();
  await expect(page.locator("#trace")).toBeFocused();
  await page.getByRole("link",{name:"Retry prediction"}).click();
  await page.getByRole("radio",{name:"Only to the right"}).check();
  await expect(page.getByRole("link",{name:"Test it in the trace"})).toHaveCount(0);
  await check.click();
  await expect(page.getByText("Lesson complete")).toBeVisible();
  await expect(page.getByText(/Only values to its right can equal 67/)).toBeVisible();
  await guide.getByRole("link",{name:"Code"}).click();
  await expect(page.locator("#implementation")).toBeFocused();
  for (const language of ["c","python","java"]) {
    await page.getByLabel("Implementation language").selectOption(language);
    await expect(page.locator("#implementation pre code")).not.toBeEmpty();
  }
});
