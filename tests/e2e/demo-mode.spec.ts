import { expect, test } from "@playwright/test"

test.describe("demo mode", () => {
  test("opens a read-only public wallet and can leave it", async ({ page }) => {
    await page.goto("/")
    await page
      .getByRole("button", {
        name: "View a public wallet in read-only demo mode",
      })
      .click()

    await expect(page.getByText(/Demo · read-only/)).toBeVisible()
    await expect(page.getByRole("button", { name: "Exit demo mode" })).toBeVisible()

    await page.getByRole("link", { name: "Portfolio", exact: true }).click()
    await expect(page).toHaveURL(/\/account$/)
    await expect(page.getByRole("heading", { name: "Portfolio" })).toBeVisible()

    await page.getByRole("button", { name: "Exit demo" }).first().click()
    await expect(page.getByText(/Demo · read-only/)).toHaveCount(0)
  })

  test("protected swap explains that signing needs a wallet", async ({ page }) => {
    await page.goto("/swap")
    await page.getByRole("button", { name: "View demo" }).click()
    await expect(page.getByRole("heading", { name: "DeFi Swap" })).toBeVisible()
    await expect(page.getByText(/cannot sign/i)).toBeVisible()
  })
})
