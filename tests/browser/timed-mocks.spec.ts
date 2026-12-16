import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("all four new mock links open the matching prompts with three languages", async ({page}) => {
  await page.goto("/learn/interview");
  const links = page.locator(".rehearsal-links").first();
  for(const id of ["safe-workflow-states","alternating-color-route","minimum-cut-order-cost","two-courier-grid"]){
    const link = links.locator('a[href="/practice/'+id+'-practice"]');
    await expect(link).toHaveAttribute("target","_blank");
    const popup = page.waitForEvent("popup");
    await link.click();
    const challenge = await popup;
    await expect(challenge.getByRole("heading",{name:"Problem statement"})).toBeVisible();
    const language = challenge.getByLabel("Workspace language");
    for(const value of ["c","python","java"]){
      await language.selectOption(value);
      await expect(language).toHaveValue(value);
    }
    await challenge.close();
  }
});

test("the mock timer follows the editor across tabs, language changes and refresh", async ({page,context})=>{
  await page.clock.install({time:new Date("2026-12-12T12:00:00Z")});
  await page.clock.pauseAt(new Date("2026-12-12T12:00:10Z"));
  await page.goto("/learn/interview");
  await page.getByRole("button",{name:"Start timer"}).click();
  await page.clock.fastForward(2000);
  const editor = await context.newPage();
  await editor.setViewportSize({width:320,height:850});
  await editor.goto("/practice/two-courier-grid-practice");
  const clock = editor.getByRole("region",{name:"Interview timer"});
  await expect(clock.getByRole("timer")).toHaveText("29:58");
  await clock.getByRole("button",{name:"Pause timer"}).click();
  await expect(page.getByRole("button",{name:"Resume timer"})).toBeVisible();
  await editor.getByLabel("Workspace language").selectOption("java");
  await editor.reload();
  await expect(clock.getByRole("timer")).toHaveText("29:58");
  await page.getByRole("button",{name:"Resume timer"}).click();
  await expect(clock.getByRole("button",{name:"Pause timer"})).toBeVisible();
  await page.clock.fastForward(1800000);
  await expect(clock.getByRole("status")).toContainText("Time is up");
  await expect(editor.getByLabel("Workspace language")).toBeEnabled();
  await clock.getByRole("button",{name:"Reset timer"}).click();
  await expect(page.getByRole("timer")).toHaveText("30:00");
  await page.getByLabel("Rehearsal format").selectOption("technical");
  await expect(clock.getByRole("timer")).toHaveText("45:00");
  await expect(clock).toContainText("Technical round");
  await page.clock.resume();
  expect(await editor.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page:editor}).include('[aria-label="Interview timer"]').analyze()).violations).toEqual([]);
  await editor.goto("/practice/two-courier-grid-practice?memory=1");
  await expect(clock).toHaveCount(0);
});
