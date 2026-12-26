import { expect, test } from "@playwright/test";

test("switching image type reuses the original and the article number", async ({ page }) => {
  await page.goto("http://localhost:3000/tools/converter");
  const number = page.getByLabel("Artikelnummer");
  await expect(number).toHaveValue(/^\d+$/);
  await number.fill("123");
  const file = page.locator('input[type="file"]');
  await file.setInputFiles("public/basic-images/Willkommen.jpg");

  const download = page.getByRole("link", { name: "Herunterladen" });
  const supportsWebP = await page.evaluate(() =>
    document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp"),
  );
  if (!supportsWebP) {
    await expect(page.getByText("Dieser Browser unterstützt den WebP-Export nicht.")).toBeVisible();
    await expect(download).toHaveAttribute("aria-disabled", "true");
    return;
  }

  async function checkOutput(width: number, height: number) {
    await expect(download).toHaveAttribute("download", "123.webp");
    const dimensions = await download.evaluate(async (link: HTMLAnchorElement) => {
      const blob = await (await fetch(link.href)).blob();
      const bitmap = await createImageBitmap(blob);
      const properties = [blob.type, bitmap.width, bitmap.height];
      bitmap.close();
      return properties;
    });
    expect(dimensions).toEqual(["image/webp", width, height]);
  }

  await checkOutput(1200, 800);
  await page.getByRole("button", { name: "Poster" }).click();
  await checkOutput(752, 400);
  await page.getByRole("button", { name: "Artikelbild" }).click();
  await checkOutput(1200, 800);
  await number.fill("123a");
  await expect(download).toHaveAttribute("aria-disabled", "true");
});
