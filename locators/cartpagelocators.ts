import { Page } from "@playwright/test";

export const cartpagelocators = (page: Page) => ({
    carttitle: page.locator('.title'),
    continueshoppingbutton: page.locator('#continue-shopping'),
    checkoutbutton:page.locator('#checkout'),
    productname:page.locator('.inventory_item_name'),
    productdescription:page.locator('.inventory_item_desc'),
    productprices:page.locator('.inventory_item_price'),
    removebutton:page.locator('.btn.btn_secondary.btn_small.cart_button'),
})