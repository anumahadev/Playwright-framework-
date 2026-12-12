import { Page } from "@playwright/test";

export const checkoutpagelocators = (page: Page) => ({
    pageinfo:page.locator('.title'),
    cancelbutton:page.locator('#cancel'),
    continuebutton:page.locator('#continue'),
    firstname:page.locator('#first-name'),
    lastname:page.locator('#last-name'),
    postalcode:page.locator('#postal-code'),
    errormsg :page.locator('.error-message-container'),

})