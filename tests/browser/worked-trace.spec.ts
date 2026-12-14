import { expect, test } from "@playwright/test";

test("a worked example can be compared, revisited and restarted with the keyboard", async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto("/learn/binary-representation");
  const trace = page.getByRole("heading",{name:"Trace the example"}).locator("..");
  await trace.getByRole("button",{name:"Go to step 3"}).press("Enter");
  await expect(trace.getByRole("status")).toHaveText(/Step 3 of 4/);
  await trace.getByRole("button",{name:"Compare steps 2 and 3"}).press("Space");
  await expect(trace.getByText("10 | value = 2",{exact:true})).toBeVisible();
  await trace.getByRole("button",{name:"Next step"}).click();
  await expect(trace.getByRole("button",{name:"Go to step 4"})).toHaveAttribute("aria-current","step");
  await trace.getByRole("button",{name:"Restart example"}).click();
  await expect(trace.getByRole("status")).toHaveText(/Step 1 of 4/);
  await expect(trace.getByRole("button",{name:"Previous step"})).toBeDisabled();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
