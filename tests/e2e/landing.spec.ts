import { expect, test } from "@playwright/test"

test.describe("landing and navigation", () => {
  test("shows the hero and answers an FAQ", async ({ page }) => {
    await page.goto("/")
    await expect(
      page.getByRole("heading", { name: "Swap like a pro" })
    ).toBeVisible()
    await expect(page.getByRole("link", { name: /Get started/ })).toHaveAttribute(
      "href",
      "/swap"
    )

    const question = page.getByRole("button", {
      name: "Why can't I swap or stake in Demo?",
    })
    await question.click()
    await expect(question).toHaveAttribute("aria-expanded", "true")
    await expect(
      page.getByText(/Demo uses someone else's public address/)
    ).toBeVisible()
  })

  test("moves between swap, staking, and home", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: "Exchange" }).first().click()
    await expect(page).toHaveURL(/\/swap$/)
    await expect(
      page.getByRole("heading", { name: "Choose how to continue" })
    ).toBeVisible()

    await page.getByRole("link", { name: "Staking" }).first().click()
    await expect(page).toHaveURL(/\/staking$/)
    await page.getByRole("link", { name: "DeFi Dashboard home" }).click()
    await expect(page).toHaveURL(/\/$/)
  })

  test("footer links to the public repository", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/notsecret32/defi-dashboard"
    )
  })
})
