import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the guest can compare stack and queue behavior on the same commands", async ({page}) => {
  await page.setViewportSize({width:390,height:850});
  await page.goto("/lab/structures");
  await page.getByLabel("Commands").fill("add:5, add:9, remove");
  await page.getByRole("button", {name:"Apply commands"}).click();
  const next = page.getByRole("button", {name:"Next step"});
  for (let i = 0; i < 3; i++) await next.click();
  await expect(page.getByText(/Removed 9/)).toBeVisible();
  await page.getByLabel("Data structure").selectOption("queue");
  for (let i = 0; i < 3; i++) await next.click();
  await expect(page.getByText(/Removed 5/)).toBeVisible();
  await page.getByRole("button", {name:"Previous step"}).click();
  await expect(page.getByRole("list", {name:"Current values"}).getByRole("listitem")).toHaveCount(2);
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});

test("graph experiments apply custom edges and show the calculated forest", async ({page}) => {
  await page.goto("/lab/graphs");
  await page.getByLabel("Graph algorithm").selectOption("spanning");
  await page.getByLabel("Vertex count").fill("4");
  await page.getByLabel("Undirected edges").fill("0-1:2, 1-2:1, 0-2:9");
  await page.getByRole("button", {name:"Apply graph"}).click();
  const next = page.getByRole("button", {name:"Next step"});
  for (let i = 0; i < 4; i++) await next.click();
  await expect(page.getByText("Minimum spanning forest weight is 3.")).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
