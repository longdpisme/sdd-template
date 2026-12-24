import { expect, test } from "@playwright/test";

test("greets the person, and asks for a name when it is empty", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Chào" }).click();
  await expect(page.getByRole("status")).toHaveText("Hãy nhập tên.");

  await page.getByLabel("Tên của bạn").fill("An");
  await page.getByRole("button", { name: "Chào" }).click();
  await expect(page.getByRole("status")).toHaveText("Chào An!");
});
