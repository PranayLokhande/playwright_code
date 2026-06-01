import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-abc-cust.orosoft.com/');
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill('+91 98989 89898');
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByTestId('input').first().fill('2');
  await page.getByTestId('input').nth(1).fill('1');
  await page.getByTestId('input').nth(2).fill('4');
  await page.getByTestId('input').nth(3).fill('3');
  await page.getByTestId('input').nth(4).fill('6');
  await page.getByTestId('input').nth(5).fill('5');
  await page.getByRole('button', { name: 'Verify OTP' }).click();
  await page.getByRole('button', { name: 'Account settings' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});