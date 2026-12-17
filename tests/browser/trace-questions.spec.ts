import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("try again with a hint, then follow the graph without submitting the lesson quiz",async ({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.goto("/learn/second-distinct-walk#trace");
  const trace=page.locator("#trace");
  await trace.getByRole("button",{name:"Go to step 2"}).click();
  const question=trace.getByRole("group",{name:/Predict step 3/});
  const twice=question.getByRole("button",{name:"Twice"});
  await twice.press("Enter");
  await expect(twice).toHaveAttribute("aria-pressed","true");
  await expect(question.getByRole("status")).toContainText("Try again");
  await question.getByRole("button",{name:"Once"}).press("Enter");
  await expect(question.getByRole("status")).toContainText("Correct");
  await expect(page.locator("#prediction input:checked")).toHaveCount(0);
  await expect(page.locator("#practice")).not.toContainText("Lesson complete");
  await trace.getByRole("button",{name:"Next step"}).click();
  await expect(question).toHaveCount(0);
  await trace.getByRole("button",{name:"Previous step"}).click();
  await expect(question.getByRole("status")).toBeEmpty();
  await expect(twice).toHaveAttribute("aria-pressed","false");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page}).include("#trace").analyze()).violations).toEqual([]);
});

test("answering during playback pauses the DP example and never blocks skipping ahead",async ({page})=>{
  await page.clock.install();
  await page.goto("/learn/optimal-endgame-dp#trace");
  const trace=page.locator("#trace");
  await trace.getByRole("button",{name:"Go to step 3"}).click();
  await trace.getByRole("button",{name:"Play example"}).click();
  const question=trace.getByRole("group",{name:/Predict step 4/});
  await question.getByRole("button",{name:"11",exact:true}).click();
  await page.clock.fastForward(5000);
  await expect(question.getByRole("status")).toContainText("Correct");
  await expect(trace.getByRole("button",{name:"Play example"})).toBeVisible();
  await trace.getByRole("button",{name:"Restart example"}).click();
  await trace.getByRole("button",{name:"Go to step 4"}).click();
  await expect(trace).toContainText("The final totals are 22 and 11");
});
