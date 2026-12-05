import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("practice challenges can be searched, filtered by stage, and progressively shown", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/practice");
  const library = page.getByRole("region", { name: "Challenge library" });
  await expect(library.getByRole("article")).toHaveCount(18);
  await library.getByRole("button", { name: "Show more challenges" }).click();
  await expect(library.getByRole("article")).toHaveCount(36);

  const search = library.getByRole("searchbox", { name: "Search challenges" });
  await search.fill("HuffMan");
  await expect(library.getByRole("article")).toHaveCount(1);
  await expect(library.getByRole("link", { name: /Minimize the archive code length/i })).toBeVisible();
  await library.getByLabel("Curriculum level").selectOption("Advanced");
  await expect(library.getByText("No matching challenges.")).toBeVisible();
  await library.getByLabel("Curriculum level").selectOption("Core");
  await expect(library.getByRole("article")).toHaveCount(1);

  await library.getByLabel("Curriculum stage").selectOption({ label: "Graphs" });
  await expect(library.getByText("No matching challenges.")).toBeVisible();
  await library.getByRole("button", { name: "Clear filters" }).click();
  await library.getByLabel("Curriculum stage").selectOption({ label: "Graphs" });
  await expect(library.getByRole("article").first()).toBeVisible();
  expect((await new AxeBuilder({ page }).include("main").analyze()).violations).toEqual([]);
});
