import{test, expect} from '@playwright/test';

test("End TO End Test" , async ({page}) => {

    await page.goto("https://www.saucedemo.com/");

    //To verify the URL and Title
    await expect(page).toHaveURL("https://www.saucedemo.com/");
    // await expect(page).toHaveTitle("swag Labs");

    //userName
    const userName = await page.locator("//input[@id='user-name']");
    await userName.fill("standard_user");
    await expect(userName).toHaveValue("standard_user");
    //password
    const password = await page.locator("//input[@id='password']");
    await password.fill("secret_sauce");
    await expect(password).toHaveValue("secret_sauce")
    //logIn Btn
    await page.click("//input[@id='login-button']");

    await page.waitForTimeout(3000);

    //select multiple product add To Cart

    //product page validation
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // await expect(page).toHaveTitle("swag Labs");

    //sauce labs backpack    await page.click("//button[@data-test='add-to-cart-sauce-labs-backpack']");
    //sauce labs bike light
    await page.click("//button[@data-test='add-to-cart-sauce-labs-bike-light']");
    //sauce labs fleece jacket
    await page.click("//button[@id='add-to-cart-sauce-labs-fleece-jacket']");
    
    await page.waitForTimeout(3000);
    //add to cart button 
    await page.click("//div[@id='shopping_cart_container']");

    //cart page validation
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    // await expect(page).toHaveTitle("swag Labs");

    await page.click("//button[@id='checkout']");

    //verify the product cost
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    // await expect(page).toHaveTitle("swag Labs");

    //form
    await page.fill("//input[@id='first-name']","kutraleeswaranC");
    await page.fill("//input[@id='last-name']","sekar");
    await page.fill("//input[@id='postal-code']","627809");
    
    await page.click("//input[@id='continue' and @name='continue']");

    await page.click("//button[@id='finish']");

    await page.waitForTimeout(2000);

    //To verify the URL and Title
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    // await expect(page).toHaveTitle("Swag Labs");

    const greetings = page.locator("//h2[contains(text(),'Thank you for your order!')]");
    const msg = await greetings.textContent();
    await expect(greetings).toHaveText("Thank you for your order!");

        console.log("After finish msg : " + msg);


    await page.click("//div[@class='bm-burger-button']");

    await page.waitForTimeout(2000);

    await page.click("//a[@id='logout_sidebar_link']");

    // await page.pause();
})