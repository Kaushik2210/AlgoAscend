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

test("guided help remains usable when WebGPU is unavailable", async ({page})=>{
  await page.addInitScript(()=>{Reflect.deleteProperty(Navigator.prototype,"gpu");});
  await page.goto("/practice/signal-sum");
  await page.getByText("Ask on-device AI",{exact:true}).first().click();
  await page.getByLabel("Question for on-device AI").fill("How can I check my first step?");
  await page.getByRole("button",{name:"Ask on-device AI"}).click();
  await expect(page.getByText(/does not support WebGPU/)).toBeVisible();
  await page.getByRole("button",{name:"Show guided help"}).click();
  await expect(page.getByText("Guided response",{exact:true})).toBeVisible();
});

test("on-device AI generates a response without posting the question", async ({page})=>{
  test.skip(process.env.ALGO_TEST_WEBGPU !== "1","Requires WebGPU and a model download.");
  test.setTimeout(220_000);
  let hostedRequests=0;
  page.on("request",request=>{if(request.url().endsWith("/api/mentor")) hostedRequests++;});
  await page.goto("/practice/signal-sum");
  await page.getByText("Ask on-device AI",{exact:true}).first().click();
  await page.getByLabel("Question for on-device AI").fill("In one short sentence, what should I check first about the input?");
  await page.getByRole("button",{name:"Ask on-device AI"}).click();
  await expect(page.getByText("On-device AI response",{exact:true})).toBeVisible({timeout:190_000});
  await expect(page.locator(".mentor-answer p")).not.toBeEmpty();
  expect(hostedRequests).toBe(0);
});
