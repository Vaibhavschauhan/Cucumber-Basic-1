import { Given, When, Then } from '@cucumber/cucumber';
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
  await browser.close();
});
