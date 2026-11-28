import { test, expect } from "@playwright/test";

test("cart offers an order summary without online payment", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("gogiggrill-cart-v1", JSON.stringify([{ id: "box-ayam", quantity: 1 }])));
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Buka navigasi" });
  if (await toggle.isVisible()) await toggle.click();
  await page.getByRole("button", { name: /Buka keranjang/ }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: /Siapkan ringkasan pesanan/ })).toBeVisible();
  await expect(dialog.getByText(/Midtrans|Sandbox/i)).toHaveCount(0);
  await expect(dialog.getByLabel("Jam pengiriman dalam WIB")).toBeVisible();
});
