import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { baseurl, username, password } from '../utils/envConfig';

test('login to sauce demo application with valid credentials', async({page})=>
{//create object for login page 
  const loginpage=new LoginPage(page)
  await page.goto(baseurl);
 await loginpage.login(username,password);
 //assertions should be done in test file
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})