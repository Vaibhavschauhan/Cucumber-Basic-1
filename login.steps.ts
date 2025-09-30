import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { chromium, type Page, type Browser } from 'playwright';

let browser: Browser;
let page: Page;


Given('I am on the Demo Blaze login page', async () => {
  browser = await chromium.launch({ headless: false }); 
  page = await browser.newPage();
  await page.goto('https://www.demoblaze.com/');
  await page.click('#login2');
});

When('I enter a valid username and password', async () => {
  await page.fill('#loginusername', 'VaibhavChauhan');  
  await page.fill('#loginpassword', 'Vaibhav@123');
});

When('I click on the login button', async () => {
  await page.click('button[onclick="logIn()"]');
});

Then('I should see the user logged in successfully', async () => {
  await page.waitForSelector('#nameofuser');
  const welcomeText = await page.textContent('#nameofuser');
  console.log("Login Success Message: ", welcomeText);
  // await browser.close();
});

When('User select a product and click on it', async () => {
  await page.locator("//a[text()='Samsung galaxy s6']").click();
  await page.locator("//a[@onclick='addToCart(1)']").click();
  await page.on('dialog', dialog => dialog.accept());


});

Then('Check product is displayed in cart folder', async () => {
  await page.locator("#cartur").click();
  const product = page.getByText('Samsung galaxy s6');
  product.isVisible;
  // Using waitForSelector directly
  await page.waitForSelector("//td[text()='Samsung galaxy s6']", { state: "visible" });

});

Then('Click on contact link and send message', async () => {
  await page.locator("//a[text()='Contact']").click();
  await page.locator('#recipient-email').fill('example@gmail.com');
  await page.locator("#recipient-name").fill('Dinga');
  await page.locator('#message-text').fill('I dont have any problem');
  await page.locator("//button[@onclick='send()']").click();
  await page.on('dialog', dialog => dialog.accept());

});
