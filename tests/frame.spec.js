import {test,expect} from '@playwright/test';

test("frames handling", async({page}) => {
    
    await page.goto(`https://rahulshettyacademy.com/AutomationPractice/`);
    
    const frameDetails = await page.frames();

        console.log("count of frame : " + frameDetails.length);
        
        for(let getUrl of frameDetails){
            console.log("frame url list : " + getUrl.url());
        }
})
test("frames methods", async({page}) => {
    
    await page.goto(`https://rahulshettyacademy.com/AutomationPractice/`);
    
    const frameDetails = await page.frames();

        console.log("count of frame : " + frameDetails.length);
        
        for(let getUrl of frameDetails){
            console.log("frame url list : " + getUrl.url());
        }

        // const iframe = await page.frame({name:"iframe-name"});
        // const iframe = await page.frame({url : "https://legacy.rahulshettyacademy.com/"});

        const iframe = await page.frameLocator(`//iframe[@id = "courses-iframe"]`);

        await iframe.locator(`(//a[text() = "Learning paths"])[1]`).click();

        await page.pause();
})
test("nestedFrame methods", async({page}) => {
    
    await page.goto(`https://demo.automationtesting.in/Frames.html`);
    
    const frameDetails = await page.frames();

        console.log("count of frame : " + frameDetails.length);
        
        for(let getUrl of frameDetails){
            console.log("frame url list : " + getUrl.url());
        }

        // const iframe = await page.frame({name:"iframe-name"});
        // const iframe = await page.frame({url : "https://legacy.rahulshettyacademy.com/"});

        const iframe = await page.frameLocator(`//iframe[@id = "courses-iframe"]`);

        await iframe.locator(`(//a[text() = "Learning paths"])[1]`).click();

        await page.pause();
})

test.only("frame locator example", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const frame = page.frameLocator("#courses-iframe");

    await frame.locator("a[href='learning-path']").click();

    await page.pause();
});