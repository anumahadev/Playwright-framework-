import { Page } from "@playwright/test";

export const finalpagelocators = (page: Page) => ({
    pageinfo:page.locator('.title'),
     successmsg: page.locator('.complete-header'),
   backhomebutton:page.locator('#back-to-products'),
    

})