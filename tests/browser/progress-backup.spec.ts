import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a guest can move learning progress to another browser", async ({ browser, page: restored }) => {
  const original = await browser.newPage();
  await restored.setViewportSize({ width: 375, height: 800 });
  try {
    await original.goto("/learn/input-output");
    await original.getByRole("radio", { name: "3", exact: true }).check();
    await original.getByRole("button", { name: "Check prediction" }).click();
    await expect(original.getByText("Lesson complete")).toBeVisible();
    await original.goto("/learn");
    const downloaded = original.waitForEvent("download");
    await original.getByRole("button", { name: "Download backup" }).click();
    const file = await (await downloaded).path();
    if (!file) throw new Error("The backup download did not complete.");

    await restored.goto("/learn");
    const backup = restored.getByRole("region", { name: "Learning progress backup" });
    await backup.getByText("Restore from a backup").click();
    const picker = backup.getByLabel("AlgoAscend backup file");
    await picker.setInputFiles({ name: "bad.json", mimeType: "application/json", buffer: Buffer.from("{}") });
    await expect(backup.getByRole("status")).toContainText("Choose a valid");
    await expect(backup.getByRole("button", { name: "Restore progress" })).toBeDisabled();
    await picker.setInputFiles(file);
    await expect(backup.getByRole("status")).toContainText("1 completed lesson");
    await backup.getByRole("button", { name: "Restore progress" }).click();
    await expect(backup.getByRole("status")).toHaveText("Learning progress restored.");
    expect((await new AxeBuilder({ page: restored }).include("main").analyze()).violations).toEqual([]);
    await restored.reload();
    await expect(restored.getByText(/^1 of \d+ published lessons complete\.$/)).toBeVisible();
  } finally {
    await original.close();
  }
});
