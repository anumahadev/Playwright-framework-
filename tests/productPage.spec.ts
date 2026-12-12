import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';
import { baseurl, username, password } from '../utils/envConfig';
import { LoginPage } from '../pages/loginPage';
import { loginlocators } from '../locators/loginlocators';
import { productpagelocators } from '../locators/productpagelocators';
import { productsToCart } from '../testdata/products';


test.describe("product page validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(baseurl);
        await loginPage.login(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    })

    test("validate logout functionality", async ({ page }) => {
        await productPage.logout();
        await expect(page.locator(loginlocators.loginButton)).toBeVisible();


    })

    test("validate about page functionality", async ({ page }) => {
        await productPage.openaboutpage();
        await expect(productpagelocators(page).requestdemobutton).toBeVisible();
        await page.goBack();
        await expect(productpagelocators(page).settingicon).toBeVisible();
    })
    test("validate product details", async ({ page }) => {
        await productPage.validateproductdetails();
        // await productPage.addFirstProductToCart();
        await productPage.addAllProductsToCart();
    })

    test("validate adding specfic products to cart", async ({ page }) => {
        await productPage.addspecificproducttocart(productsToCart);

    })
    test("Filter by name A to Z", async () => {
        await productPage.filterbynameAtoZ();
        const names = await productPage.getproductnames();
        //copy to another array and apply sort
        const sorted = [...names].sort();
        expect(names).toEqual(sorted);
    }
    )
    test("Filter by name Z to A", async () => {
       await productPage.filterbynameZtoA();
       const name=await productPage.getproductnames();
       const sorted=[...name].sort().reverse();
       expect(name).toEqual(sorted);
    }
    )
    test("Filter by price low to high", async () => {
      await productPage.filtetbypricelowtohigh();
      const prices = await productPage.getproductprices();
      const sortedprice=[...prices].sort((a,b)=>a-b)
      expect(prices).toEqual(sortedprice)
    }
    )
    test("Filter by price high to low", async () => {
     await productPage.filtetbypricehightolow();
     const prices=await productPage.getproductprices();
     const sortedprice=[...prices].sort((a,b)=>b-a)
     expect (prices).toEqual(sortedprice)
    }
    )

})