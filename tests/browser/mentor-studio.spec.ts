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

test("stopping on-device help returns keyboard focus to the ask button", async ({page}) => {
  await page.addInitScript(() => {
    // Keep inference pending until the learner cancels it, without fetching a model.
    if (!("gpu" in navigator)) Object.defineProperty(navigator, "gpu", {value: {}});
    const NativeWorker = window.Worker;
    window.Worker = class extends NativeWorker {
      constructor() {
        const url = URL.createObjectURL(new Blob([""], {type: "text/javascript"}));
        super(url);
        URL.revokeObjectURL(url);
      }
    };
  });
  await page.goto("/learn/mentor");
  await page.getByText("Ask on-device AI", {exact: true}).first().click();
  await page.getByRole("textbox", {name: "Question for on-device AI"}).fill("Give me one clue.");
  const ask = page.getByRole("button", {name: "Ask on-device AI"});
  await ask.press("Enter");
  await expect(ask).toBeDisabled();
  const stop = page.getByRole("button", {name: "Stop", exact: true});
  await expect(stop).toBeVisible();
  await expect(ask).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(stop).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").filter({hasText: "Stopped."})).toBeVisible();
  await expect(ask).toBeFocused();
  await expect(ask).toBeEnabled();
});
