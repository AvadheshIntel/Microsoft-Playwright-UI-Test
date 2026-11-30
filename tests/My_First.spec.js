// const { test, expect } = require('@playwright/test');

// const { Hello, World } = require('./demo/hello');

// import {Hello,world} from './demo/hello';

// console.log(Hello());
// console.log(World());

const { test, expect } = require("@playwright/test");

test("My first test", async ({ page }) => {
  await page.goto("https://google.com");
  await expect(page).toHaveTitle("Google");
});
