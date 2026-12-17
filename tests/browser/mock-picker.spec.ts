import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { lessons } from "../../lib/curriculum";

const mockCount = lessons.filter(lesson=>lesson.stage===14 && lesson.minutes===30).length;

test("find a graph or DP round and follow the time plan without resetting the timer", async ({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.clock.install();
  await page.goto("/learn/interview");
  const search = page.getByRole("searchbox",{name:"Search challenges"});
  const list = page.getByRole("list",{name:"Interview challenges"});
  await expect(list.getByRole("link")).toHaveCount(mockCount);
  await page.getByRole("button",{name:"Start timer"}).click();
  const phase = page.locator('.rehearsal-steps [aria-current="step"]');
  await expect(phase).toContainText("Clarify");
  await page.clock.fastForward(240000);
  await expect(phase).toContainText("baseline");
  await page.getByLabel("Challenge topic").selectOption({label:"Graphs"});
  await expect(list.getByRole("link",{name:/discounted route/i})).toBeVisible();
  await expect(list.getByRole("link",{name:/parallel build/i})).toBeVisible();
  await search.fill("alternating");
  await expect(list.getByRole("link")).toHaveCount(1);
  await expect(list.getByRole("link")).toHaveAttribute("href","/practice/alternating-color-route-practice");
  await page.getByText("Review the worked solutions").click();
  await expect(page.locator('details a[href="/learn/alternating-color-route"]')).toBeVisible();
  await page.getByLabel("Challenge topic").selectOption({label:"Dynamic programming"});
  await expect(page.getByText("No challenges match these filters.")).toBeVisible();
  await page.getByRole("button",{name:"Clear filters"}).click();
  await expect(search).toBeFocused();
  await expect(list.getByRole("link")).toHaveCount(mockCount);
  await page.getByLabel("Challenge topic").selectOption({label:"Dynamic programming"});
  await expect(list.getByRole("link",{name:/couriers/})).toBeVisible();
  await expect(list.getByRole("link",{name:/palindrome cuts/i})).toBeVisible();
  await expect(list.getByRole("link",{name:/target sign assignments/i})).toBeVisible();
  await expect(page.getByRole("button",{name:"Pause timer"})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page}).include(".rehearsal-grid").analyze()).violations).toEqual([]);
});
