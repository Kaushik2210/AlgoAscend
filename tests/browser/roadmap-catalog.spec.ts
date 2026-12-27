import { expect, test } from "@playwright/test";

test("catalog filters only accept input once they can update the lesson list", async ({page}) => {
  let resume!: () => void;
  const scriptsReady = new Promise<void>(resolve => { resume = resolve; });
  await page.route("**/_next/static/**/*.js*", async route => {
    await scriptsReady;
    await route.continue();
  });
  const catalog = page.getByRole("region", {name:"Lesson catalog"});
  const search = catalog.getByRole("searchbox", {name:"Search lessons"});
  const progress = catalog.getByLabel("Lesson progress", {exact:true});
  try {
    await page.goto("/learn", {waitUntil:"commit"});
    await expect(progress).toBeDisabled();
    await expect(search).toBeDisabled();
  } finally {
    resume();
  }
  await progress.selectOption("started");
  await expect(catalog.getByRole("status")).toContainText("No lessons");
  await progress.selectOption("all");
  await search.fill("retrograde-games");
  await expect(catalog.getByRole("status")).toHaveText("1 lesson");
});

test("roadmap combines lesson discovery, progress and direct practice on mobile", async ({page}) => {
  await page.setViewportSize({width:375,height:850});
  await page.goto("/learn");
  const catalog = page.getByRole("region", {name:"Lesson catalog"});
  const search = catalog.getByRole("searchbox", {name:"Search lessons"});
  const progress = catalog.getByLabel("Lesson progress", {exact:true});
  await expect(search).toBeInViewport();
  await search.fill("  BiNary SEARCH ");
  await expect(catalog.getByRole("link", {name:/^Binary search 14 min/})).toBeVisible();
  await expect(catalog.getByRole("link", {name:"Practice Binary search", exact:true})).toHaveAttribute("href","/practice/first-signal");
  await progress.selectOption("completed");
  await expect(catalog.getByRole("status")).toContainText("No lessons");
  await catalog.getByRole("button",{name:"Clear filters"}).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
  await expect(progress).toHaveValue("all");
  const firstLesson = catalog.getByRole("link", {name:/^Input, process, output/});
  await firstLesson.click();
  await page.getByRole("radio", {name:"3",exact:true}).check();
  await page.getByRole("button",{name:"Check prediction"}).click();
  await page.getByRole("link",{name:"Back to roadmap"}).click();
  await progress.selectOption("completed");
  await expect(catalog.getByRole("status")).toContainText("1 lesson");
  await expect(firstLesson.getByText("Ready for practice", {exact:true})).toBeVisible();
  await expect(catalog.getByRole("link",{name:/^Binary representation/})).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});
