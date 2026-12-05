import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guest tree, index, and computation traces expose their final state", async ({page}) => {
  await page.setViewportSize({width:390,height:850});
  await page.goto("/lab/trees");
  await page.getByLabel("Tree structure").selectOption("avl");
  for(let i=0;i<3;i++) await page.getByRole("button",{name:"Next step"}).click();
  await expect(page.getByText(/left at 3, right at 8/)).toBeVisible();

  await page.goto("/lab/indexes");
  await page.getByLabel("Index structure").selectOption("segment");
  await page.getByRole("slider",{name:/Timeline/}).press("End");
  await expect(page.getByText("Minimum in [0, 3) is 4.")).toBeVisible();

  await page.goto("/lab/computation");
  await page.getByRole("combobox", {name:/^Computation/}).selectOption("dp");
  await page.getByRole("slider",{name:/Timeline/}).press("End");
  await expect(page.getByText("Minimum to make 6 is 2 coins.")).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
