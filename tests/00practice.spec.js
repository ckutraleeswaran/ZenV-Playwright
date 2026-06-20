import {test, expect } from '@playwright/test';

test("amazon logIn" , async ({page}) => {

    await page.goto(`https://www.amazon.in/`);

    await page.waitForTimeout(5000);

    try{
        
    await page.click('text=Continue shopping',{

        timeout:3000
    })
    
        console.log("clicked continue shopping");
    }
    catch{
        console.log("continue shopping page not displayed");
        
    }

    await page.waitForTimeout(3000);

    await page.locator(`//input[@name="field-keywords" and @type="text" ]`).fill(`vivo v70pro`);

    await page.locator(`//input[@value="Go"]`).click();

    await page.waitForTimeout(3000);
})

// frames 
test("iframes", async({page}) => {

    await page.goto(`https://www.dezlearn.com/nested-iframes-example/`);

    await page.waitForTimeout(3000);

    //finding the number frames inside the page
    const frameList = await page.frames();
        console.log('number of frames : ' + frameList.length);

    //approaching ( parent ) frame
    const parentFrame = page.frameLocator(`//iframe[@id="parent_iframe"]`);    
    //click the parent frame button
    await parentFrame.locator(`//button[@id="u_5_5"]`).click();

    const btn = parentFrame.locator(`//p[contains(text(),'iframe 1')]`);
    //assert the parent frame is clicked successfully or not
    await expect(btn).toContainText(`iframe 1`);

    //switch into the nested / child frame
    // const childOne = await parentFrame.frameLocator(`//iframe[@id="iframe1"]`);.
    const childOne = await parentFrame.frameLocator(`//iframe[@name="demo_frame1"]`);
    await childOne.locator(`//button[@id="u_5_6"]`).click();
    
    //assert the child frame is clicked successfully or not
    const btnTwo = childOne.locator(`//p[contains(text(),'iframe 2')]`);
    await expect(btnTwo).toContainText('frame 2');

})