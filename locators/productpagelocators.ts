import { Page } from "@playwright/test";

export const productpagelocators = (page: Page) => ({
    settingicon: page.locator('#react-burger-menu-btn'),
    logoutlink: page.locator('#logout_sidebar_link'),
    aboutlink: page.locator('#about_sidebar_link'),
    requestdemobutton: page.locator('a[href="/request-demo"]:visible').first(),
    productname: page.locator('.inventory_item_name'),
    productcard: page.locator('.inventory_item'),

    //productname:page.locator('div[data-test="inventory-item-name"]'),
    productdescription:page.locator('.inventory_item_desc'),
    productprices:page.locator('.inventory_item_price'),
    addtocartbutton:page.getByRole('button',{ name: 'Add to cart'}),
    filterdropdown:page.locator('.product_sort_container'),
    filternameatoz:page.locator('option[value="az"]') ,
    filternameztoa:page.locator('option[value="za"]'),
    filterpricehightolow:page.locator('option[value="hilo"]'),
    filterpricelowtohigh:page.locator('option[value="lohi"]'),
    cartlink:page.locator('.shopping_cart_link'),

})