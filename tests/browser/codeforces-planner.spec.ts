import {expect,test} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guests can filter external practice and open a listed contest",async ({page})=>{
  await page.setViewportSize({width:390,height:850});
  await page.route("**/api/codeforces/upcoming",route=>route.fulfill({json:{
    contests:[{id:456,name:"Sample Round",startsAt:Date.UTC(2027,0,2)}],
  }}));
  await page.goto("/practice/external");
  await page.getByLabel("Problem rating").selectOption("1400-1600");
  await page.getByLabel("Practice topic").selectOption("graphs");
  await expect(page.getByRole("link",{name:"Open filtered Codeforces problems"})).toHaveAttribute("href",/tags=graphs%2C1400-1600/);
  await page.getByRole("button",{name:"Load upcoming rounds"}).click();
  await expect(page.getByRole("link",{name:"Sample Round"})).toHaveAttribute("href","https://codeforces.com/contest/456");
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
