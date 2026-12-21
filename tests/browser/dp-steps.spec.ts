import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("unavailable DP cells stay inside the table scroll area on narrow screens",async ({page})=>{
  await page.setViewportSize({width:320,height:820});
  await page.goto("/learn/equal-towers#trace");
  const table=page.getByRole("table",{name:"Shorter height by gap after each block"});
  await expect(table.getByRole("cell",{name:"Not applicable",exact:true})).toHaveCount(4);
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  const last=table.getByRole("button",{name:/Row \+3, column 5/});
  await last.press("Enter");
  await expect(last).toHaveAttribute("aria-pressed","true");
  await expect.poll(()=>table.evaluate(t=>t.parentElement!.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole("button",{name:"Go to step 2",exact:true}).click();
  await expect(last).toHaveText("0");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("tabbing backwards reveals a DP cell hidden behind the sticky row heading",async ({page})=>{
  await page.setViewportSize({width:375,height:850});
  await page.goto("/learn/palindrome-cut-budget#trace");
  await page.getByRole("button",{name:"Go to step 3"}).click();
  const table=page.getByRole("table",{name:"Minimum pieces by prefix length"});
  const cells=table.getByRole("button");
  await table.scrollIntoViewIfNeeded();
  await expect.poll(()=>table.evaluate(t=>t.parentElement!.scrollLeft)).toBeGreaterThan(30);
  await cells.nth(1).press("Shift+Tab");
  await expect(cells.first()).toBeFocused();
  await expect.poll(()=>table.evaluate(t=>{
    const cell=t.querySelector("button")!.getBoundingClientRect();
    const label=t.querySelector("tbody th")!.getBoundingClientRect();
    return cell.left >= label.right && document.elementFromPoint(cell.left+22,cell.top+22)===document.activeElement;
  })).toBe(true);
  await cells.first().press("Enter");
  await expect(cells.first()).toHaveAttribute("aria-pressed","true");
});

test("a wide table brings the new target into view on a narrow screen",async ({page})=>{
  await page.setViewportSize({width:320,height:850});
  await page.goto("/learn/bit-parallel-subset-sum#trace");
  await page.getByRole("button",{name:"Go to step 4"}).click();
  await page.locator("#trace").evaluate(el=>el.scrollIntoView({behavior:"instant"}));
  await expect(page.getByRole("button",{name:/Row 6–11, column \+5, 11/})).toBeInViewport({ratio:0.95});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("pinning a DP cell follows the interval as the recurrence runs and rewinds",async ({page})=>{
  await page.setViewportSize({width:320,height:850});
  await page.goto("/learn/palindrome-insertions-interval-dp#trace");
  const panel = page.getByRole("group",{name:"Interactive DP table"});
  const cell = panel.getByRole("button",{name:/Row 0 a, column 3 a/i});
  await cell.press("Enter");
  await expect(panel).toContainText("Not filled yet");
  await panel.getByRole("button",{name:"Jump to step 4"}).click();
  await expect(cell).toHaveAttribute("aria-pressed","true");
  await expect(cell).toHaveText("1");
  await expect(panel).toContainText("dp[1][2]");
  await page.getByRole("button",{name:"Previous step"}).click();
  await expect(panel).toContainText("Not filled yet");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page}).include("#trace").analyze()).violations).toEqual([]);
});

test("tree matching keeps blocked and free states separate",async ({page})=>{
  await page.goto("/learn/maximum-weight-matching-on-a-tree#trace");
  const table = page.getByRole("table",{name:"Best matching weight"});
  await page.getByRole("button",{name:"Go to step 4"}).click();
  await expect(table.getByRole("button",{name:/Row 1, column Free/i})).toHaveText("13");
  await expect(table.getByRole("button",{name:/Row 1, column Blocked/i})).toHaveText("9");
  await page.getByRole("button",{name:"Restart example"}).click();
  await expect(table.getByRole("button",{name:/Row 1, column Free/i})).toHaveText("·");
});
