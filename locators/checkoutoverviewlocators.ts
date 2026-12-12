import { Page } from "@playwright/test";

export const checkoutoverviewlocators = (page: Page) => ({
    pageinfo:page.locator('.title'),
     productname: page.locator('.inventory_item_name'),
   productdescription:page.locator('.inventory_item_desc'),
    productprices:page.locator('.inventory_item_price'),
    cancelbutton:page.locator('#cancel'),
    finishbutton:page.locator('#finish'),
    itemtotal:page.locator('.summary_subtotal_label'),
    tax:page.locator('.summary_tax_label'),
    total:page.locator('.summary_total_label'),

})