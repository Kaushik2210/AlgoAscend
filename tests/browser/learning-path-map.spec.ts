import {expect,test} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a guest can explore prerequisites and see path progress",async ({page})=>{
  await page.setViewportSize({width:390,height:850});
  await page.goto("/learn/paths");
  await expect(page.getByText("Preparation suggested").first()).toBeVisible();
  const path = page.getByRole("heading",{name:"Programming foundations",exact:true}).locator("..");
  await path.getByRole("listitem").first().getByRole("link").click();
  await expect(page).toHaveURL(/\/learn\/input-output$/);
  await expect.poll(() => page.evaluate(() => {
    const profile = JSON.parse(localStorage.getItem("algoascend-guest-v1") ?? "{}");
    return profile.openedLessons?.includes("input-output");
  })).toBe(true);
  await page.getByRole("link",{name:"Back to roadmap"}).click();
  await page.getByRole("link",{name:"Explore learning paths"}).click();
  await expect(path.getByRole("listitem").first()).toContainText("In progress");
  await page.getByRole("combobox",{name:"Learning path"}).selectOption("graphs");
  await expect(page.getByRole("heading",{name:"Graph algorithms",exact:true})).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
