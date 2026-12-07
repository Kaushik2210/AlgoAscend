import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guests can find a counterexample, repair it, and check complexity", async ({page}) => {
  await page.setViewportSize({width:390,height:850});
  await page.goto("/practice/workshop");
  await page.getByRole("button", {name:"Stress test 50 arrays"}).click();
  await expect(page.getByText(/Case \d+ disagreed/)).toBeVisible();
  await page.getByLabel("Initialize the best sum").selectOption("nonempty");
  await page.getByRole("button", {name:"Compare on this input"}).click();
  await expect(page.getByText(/Both methods returned/)).toBeVisible();
  await page.getByLabel("Time complexity").selectOption("O(log n)");
  await page.getByRole("button", {name:"Check complexity"}).click();
  await expect(page.getByText(/Correct. After k steps/)).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
  await page.goto("/learn/translate");
  await page.getByLabel("Second language").selectOption("java");
  await expect(page.getByRole("heading",{name:"Java",exact:true})).toBeVisible();
  await expect(page.getByRole("heading",{name:"C",exact:true})).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
