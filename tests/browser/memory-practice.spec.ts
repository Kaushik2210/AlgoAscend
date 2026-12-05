import { expect, test } from "@playwright/test";

test("guest memory practice keeps separate code and can review an authored explanation", async ({page}) => {
  await page.goto("/learn/input-output");
  await page.getByRole("radio",{name:"3",exact:true}).check();
  await page.getByRole("button",{name:"Check prediction"}).click();
  await page.getByRole("link",{name:"Code from memory"}).click();
  await expect(page.getByRole("heading",{name:"Code from memory"})).toBeVisible();
  await page.getByRole("button",{name:"Use plain text editor"}).click();
  const editor=page.getByRole("textbox",{name:"Source code"});
  await expect(editor).toHaveValue("");
  await editor.fill("# recall draft");
  await page.goto("/practice/signal-sum");
  await page.getByRole("button",{name:"Use plain text editor"}).click();
  await expect(editor).not.toHaveValue("# recall draft");
  await page.getByLabel("Personal notes").fill("Read the two integers and add them.");
  await page.getByRole("button",{name:"Compare my explanation"}).click();
  await expect(page.getByRole("heading",{name:"Check your explanation"})).toBeVisible();
  await page.goto("/practice/signal-sum?memory=1");
  await page.getByRole("button",{name:"Use plain text editor"}).click();
  await expect(editor).toHaveValue("# recall draft");
  await expect(page.getByRole("heading",{name:"Progressive hints"})).toHaveCount(0);
});
