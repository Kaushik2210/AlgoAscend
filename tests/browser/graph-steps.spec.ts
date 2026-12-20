import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a dashed road explains whether to reverse it or exclude it",async ({page})=>{
  await page.setViewportSize({width:320,height:900});
  const graph=page.getByRole("group",{name:"Interactive graph"});
  const details=graph.locator('[aria-live="polite"]');
  const diagram=graph.getByRole("img");
  await page.goto("/learn/directed-tree-roots#trace");
  await graph.getByRole("button",{name:"Inspect vertex 1",exact:true}).press("Enter");
  await expect(graph).toContainText("Dashed · needs reversal");
  await expect(diagram).toHaveAccessibleName(/2 → 1 \(needs reversal\)/);
  await expect(details).toContainText("2 → 1 (needs reversal)");
  await page.getByRole("button",{name:"Go to step 3",exact:true}).click();
  await expect(details).toContainText("0 → 1 (needs reversal)");
  await expect(details).not.toContainText("2 → 1 (needs reversal)");
  await expect(diagram).not.toHaveAccessibleName(/2 → 1 \(needs reversal\)/);
  await page.goto("/learn/k-core-peeling#trace");
  await page.getByRole("button",{name:"Go to step 2",exact:true}).click();
  await graph.getByRole("button",{name:"Inspect vertex 3",exact:true}).press("Enter");
  await expect(graph).toContainText("Dashed · excluded");
  await expect(details).toContainText("3 – 4 (excluded)");
  await expect(diagram).toHaveAccessibleName(/3 – 4 \(excluded\)/);
});

test("one-way road arrows and pinned connections follow the bridge walkthrough",async ({page})=>{
  await page.setViewportSize({width:320,height:900});
  await page.goto("/learn/two-way-bridges#trace");
  const graph=page.getByRole("group",{name:"Interactive graph"});
  const details=graph.locator('[aria-live="polite"]');
  const diagram=graph.getByRole("img");
  await graph.getByRole("button",{name:"Inspect vertex 2"}).press("Enter");
  await expect(diagram.locator("path")).toHaveCount(0);
  await expect(details).toContainText("1 – 2");
  await page.getByRole("button",{name:"Go to step 3"}).click();
  await expect(diagram.locator("path")).toHaveCount(2);
  await expect(details).toContainText("1 → 2");
  await expect(details).toContainText("2 – 0");
  await page.getByRole("button",{name:"Go to step 5"}).click();
  await expect(diagram.locator("path")).toHaveCount(3);
  await expect(diagram).toHaveAccessibleName(/2 → 0, 2 – 3/);
  await expect(details).toContainText("2 – 3");
  await page.getByRole("button",{name:"Restart example"}).click();
  await expect(diagram.locator("path")).toHaveCount(0);
  await expect(details).toContainText("2 – 0");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("pinned vertices explain changes in the distance being tracked",async ({page})=>{
  await page.setViewportSize({width:320,height:850});
  const graph=page.getByRole("group",{name:"Interactive graph"});
  const details=graph.locator('[aria-live="polite"]');
  const step=(n:number)=>page.getByRole("button",{name:"Go to step "+n,exact:true}).click();
  await page.goto("/learn/keys-and-doors#trace");
  await graph.getByRole("button",{name:"Inspect vertex 1"}).press("Enter");
  await step(2);
  await expect(details).toContainText("Steps without key 1");
  await step(3);
  await expect(graph).toContainText("Steps with key below vertex");
  await expect(details).toContainText("Steps with key not reached");
  await step(4);
  await expect(details).toContainText("Steps with key 3");
  await page.goto("/learn/shared-delivery-route#trace");
  await graph.getByRole("button",{name:"Inspect vertex 2"}).press("Enter");
  await expect(details).toContainText("Cost from 0 to 2 is 3");
  await step(2);
  await expect(details).toContainText("Cost from 1 to 2 is 2");
  await step(3);
  await expect(details).toContainText("Cost to 3 from 2 is 4");
  await expect(details).toContainText("3 → 2");
  await step(4);
  await expect(details).toContainText("Trip total 9");
  await graph.getByRole("button",{name:"Inspect vertex 0"}).press("Enter");
  await expect(details).toContainText("Trip total unavailable");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("Johnson's reduced costs appear together in the graph and the pinned edge list",async ({page})=>{
  await page.setViewportSize({width:320,height:850});
  await page.goto("/learn/johnson-reweighting#trace");
  const graph=page.getByRole("group",{name:"Interactive graph"});
  await graph.getByRole("button",{name:"Inspect vertex 1"}).press("Enter");
  await expect(graph).toContainText("1 → 2 (-3)");
  await page.getByRole("button",{name:"Go to step 3"}).click();
  await expect(graph.getByRole("img")).toHaveAccessibleName(/1 → 2 \(0\)/);
  await expect(graph).toContainText("1 → 2 (0)");
  await page.getByRole("button",{name:"Go to step 5"}).click();
  await expect(graph).toContainText("1 → 2 (-3)");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});

test("a pinned workflow state reports its outgoing transitions as the queue drains",async ({page})=>{
  await page.goto("/learn/safe-workflow-states#trace");
  const graph = page.getByRole("group",{name:"Interactive graph"});
  await graph.getByRole("button",{name:"Inspect vertex 0"}).press("Enter");
  await expect(graph).toContainText("Vertex 0 · Pending exits 2");
  await page.getByRole("button",{name:"Go to step 4"}).click();
  await expect(graph).toContainText("Vertex 0 · Pending exits 1");
  await expect(graph).toContainText("0 → 1 (excluded)");
});

test("graph steps update distances, inspected edges and playback together", async ({page}) => {
  await page.setViewportSize({width:320,height:850});
  await page.goto("/learn/dijkstra-shortest-path#trace");
  const trace = page.getByRole("group",{name:"Lesson trace"});
  const graph = trace.getByRole("group",{name:"Interactive graph"});
  await graph.getByRole("button",{name:"Inspect vertex B",exact:true}).press("Enter");
  await expect(graph).toContainText("Distance to B is ∞");
  await trace.getByRole("button",{name:"Go to step 3"}).click();
  await expect(graph).toContainText("Distance to B is 3");
  await expect(graph).toContainText("C → B (1)");
  await trace.getByRole("button",{name:"Previous step"}).click();
  await expect(graph).toContainText("Distance to B is 6");
  await page.clock.install();
  await trace.getByRole("button",{name:"Play example"}).press("Enter");
  await page.clock.fastForward(3500);
  await trace.getByRole("button",{name:"Pause example"}).press("Enter");
  await expect(graph).toContainText("Distance to B is 3");
  await trace.getByRole("button",{name:"Restart example"}).click();
  await expect(graph).toContainText("Distance to B is ∞");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
  expect((await new AxeBuilder({page}).include("#trace").analyze()).violations).toEqual([]);
});

test("SCC inspection distinguishes an isolated vertex and a source component",async ({page})=>{
  await page.goto("/learn/minimum-seeds-with-scc-condensation#trace");
  const diagram = page.getByRole("group",{name:"Interactive graph"});
  await diagram.getByRole("button",{name:"Inspect vertex 5",exact:true}).click();
  await expect(diagram).toContainText("No incident edges");
  await page.getByRole("button",{name:"Go to step 3"}).click();
  await expect(diagram).toContainText("1, 4 and 5");
  await diagram.getByRole("button",{name:"Inspect vertex 2",exact:true}).click();
  await expect(diagram).toContainText("1 ↔ 2");
  await expect(diagram).toContainText("2 → 3");
});
