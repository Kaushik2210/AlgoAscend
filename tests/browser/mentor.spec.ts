import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a guest gets progressive guidance without a provider", async ({ page }) => {
  await page.setViewportSize({ width:390,height:850 });
  await page.goto("/practice/signal-sum");
  const panel = page.getByRole("heading",{name:"AlgoMentor",exact:true}).locator("..");
  await panel.getByRole("button",{name:"Show guided help"}).click();
  const response = panel.locator(".mentor-answer p");
  const firstHint = await response.textContent();
  await panel.getByRole("button",{name:"Show next guided hint"}).click();
  await expect(response).not.toHaveText(firstHint!);
  await panel.getByRole("combobox",{name:"Teaching mode"}).selectOption("debug");
  await panel.getByRole("button",{name:"Show guided help"}).click();
  await expect(response).toContainText("Run a tiny case");
  expect((await new AxeBuilder({page}).include(".mentor").analyze()).violations).toEqual([]);
  await page.goto("/practice/signal-sum?round=example");
  await expect(page.getByRole("heading",{name:"AlgoMentor",exact:true})).toHaveCount(0);
});
