import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shows the sample collection without horizontal overflow", async ({ page }) => {
  await expect(page.getByRole("article")).toHaveCount(6);
  await expect(page.getByRole("status")).toHaveText("6 podcasts found");
  await expect(page.getByText("All podcasts and hosts are fictional sample content.", { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("searches titles, hosts, and descriptions case-insensitively", async ({ page }) => {
  const search = page.getByRole("searchbox");
  for (const query of ["  CURIOUS circuit  ", "Maya Chen", "helpful robots"]) {
    await search.fill(query);
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "The Curious Circuit", exact: true })).toBeVisible();
  }
});

test("combines topic and search filters and resets an empty result", async ({ page }) => {
  const search = page.getByRole("searchbox");
  const nature = page.getByRole("button", { name: "Nature", exact: true });
  await nature.click();
  await expect(nature).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Small Wild Things", exact: true })).toBeVisible();
  await search.fill("robots");
  await expect(page.getByRole("status")).toHaveText("0 podcasts found");
  await expect(page.getByRole("article")).toHaveCount(0);
  await page.getByRole("button", { name: "Show all podcasts" }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
  await expect(page.getByRole("button", { name: "All topics", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("article")).toHaveCount(6);
});

test("supports keyboard navigation and resetting search results", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to discovery" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.type("science");
  await expect(page.getByRole("status")).toHaveText("1 podcast found");
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByRole("article")).toHaveCount(6);
});
