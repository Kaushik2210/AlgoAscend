import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guests can choose a topic and find guidance in the tutor studio", async ({page})=>{
  await page.setViewportSize({width:390,height:850});
  await page.goto("/learn/mentor");
  await page.getByRole("combobox",{name:"Tutor topic"}).selectOption({label:"Binary search"});
  await page.getByRole("combobox",{name:"Tutor language"}).selectOption("java");
  await expect(page.getByRole("link",{name:"Open the lesson"})).toHaveAttribute("href","/learn/binary-search");
  await page.getByRole("combobox",{name:"Teaching mode"}).selectOption("interview");
  await page.getByRole("button",{name:"Show guided help"}).click();
  await expect(page.getByText(/Walk me through one example aloud/)).toBeVisible();
  await page.getByText("Ask on-device AI",{exact:true}).first().click();
  await expect(page.getByLabel("Question for on-device AI")).toBeVisible();
  expect((await new AxeBuilder({page}).include("main").analyze()).violations).toEqual([]);
});
