import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("introduces the brand, preserves resource links, and fits the viewport", async ({
  page,
}) => {
  await expect(page).toHaveTitle("Goose Radio | Good stories. Great company.");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Good stories.",
  );
  await expect(page.getByRole("article")).toHaveCount(3);
  await expect(
    page.getByRole("link", { name: "Built with Next.js" }),
  ).toHaveAttribute("href", "https://nextjs.org/docs");
  await expect(
    page.getByRole("link", { name: "Learn Next.js" }),
  ).toHaveAttribute("href", "https://nextjs.org/learn");
  await page.getByRole("link", { name: "Explore the episodes" }).click();
  await expect(page).toHaveURL(/#episodes$/);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("filters episodes and restores the full collection", async ({ page }) => {
  for (const [category, title] of [
    ["Slow living", "The fine art of doing absolutely nothing"],
    ["The natural world", "A field guide to getting a little lost"],
    ["Good company", "Finding your people (and your pond)"],
  ]) {
    const filter = page.getByRole("button", { name: category, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(page.getByRole("article")).toContainText(title);
    await expect(page.getByRole("status")).toHaveText("1 episode shown");
  }
  await page.getByRole("button", { name: "All episodes", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(3);
});

test("saves and removes a pick, with an actionable empty state", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Saved", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Your flock starts here." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Discover episodes" }).click();
  await page
    .getByRole("button", {
      name: "Save The fine art of doing absolutely nothing",
      exact: true,
    })
    .click();
  await page.getByRole("button", { name: "Saved (1)", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  const unsave = page.getByRole("button", {
    name: "Unsave The fine art of doing absolutely nothing",
  });
  await expect(unsave).toHaveAttribute("aria-pressed", "true");
  await unsave.click();
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Your flock starts here." }),
  ).toBeVisible();
});

test("opens and closes accessible field notes without claiming audio playback", async ({
  page,
}) => {
  const first = page.getByRole("article").first();
  const second = page.getByRole("article").nth(1);
  await expect(first.locator(".episode-notes")).toBeHidden();
  await first.getByRole("button", { name: "Read field notes" }).click();
  await expect(
    first.getByRole("button", { name: "Close field notes" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(first.locator(".episode-notes")).toBeVisible();
  await second.getByRole("button", { name: "Read field notes" }).click();
  await expect(first.locator(".episode-notes")).toBeHidden();
  await expect(second.locator(".episode-notes")).toBeVisible();
  await second.getByRole("button", { name: "Close field notes" }).click();
  await expect(second.locator(".episode-notes")).toBeHidden();
  await expect(
    page.getByText(/illustrative collection, not playable audio/),
  ).toBeVisible();
});
