import{test,expect} from '@playwright/test';

test("testAutomationPractice.blogspot.com/" , async({page}) => {

    await page.goto(`https://testautomationpractice.blogspot.com/`);
    await page.waitForTimeout(3000);

    const name            = page.locator(`//input[@id="name"  and @class="form-control"]`)        //name locator
    const email           = page.locator(`//input[@id="email"  and @class="form-control"]`)       //email locator
    const phone           = page.locator(`//input[@id="phone"  and @class="form-control"]`)       //phone locator
    const address         = page.locator(`//label[contains(text(),'Address:')]`)                  //address locator
    const genderMale      = page.locator(`//input[@id="male" and @name="gender"]`)                //radio Button for male locator
    const genderfeMale    = page.locator(`//input[@id="female" and @name="gender"]`)              //radio Button for female locator 
    const saturday        = page.locator(`//input[@id="saturday"]/parent::div`)                   //saturday - checkBox locator
    const tuesday         = page.locator(`//input[@id="tuesday"]/parent::div`)                    //tuesday - checkBox locator
    const redColor        = page.locator(`//option[normalize-space(text()='Red')]/parent::select[@id="colors"]`)     //Red    - color locator
    const greenColor      = page.locator(`//option[normalize-space(text()='Green')]/parent::select[@id="colors"]`)   //Green - color locator
    const blueColor       = page.locator(`//option[normalize-space(text()='Blue')]/parent::select[@id="colors"]`)    //Blue  - color locator 
    const animalDog       = page.locator(`//option[normalize-space(text()='Dog')]/parent::select[@id="animals"]`)    //Dog   - animal locator
    const datePickerOne   = page.locator(`//input[@id="datepicker"]/parent::p[contains(text(),'Date Picker 1')]`)    //DatePicker - (mm/dd/yyyy) format locator
    const datePickerTwo   = page.locator(`//input[@id="txtDate"]/parent::p[contains(text(),'Date Picker 2')]`)       //DatePicker - (dd/mm/yyyy) format locator
    const startDate       = page.locator(`//input[@id="start-date"]/parent::div[@class="date-picker-box"]`)          //startDate  - (mm/dd/yyyy) format locator
    const endsDate        = page.locator(`//input[@id="end-date"]/parent::div[@class="date-picker-box"]`)            //end Date   - (mm/dd/yyyy) format locator

    await name.fill(`KutraleeswaranC`);
    await email.fill(`Kutraleeswaranc@gmail.com`);
    await phone.fill(`9876543210`);
    await address.fill(`No.6 - Vivenkanandar street, dubai`);
    await genderMale.check();

    //by using for of loop to select multiple check box
    //multiple checbox locator inside the array variable
    const days = [saturday,tuesday];

    for(let i of days){
        await days(i).click();
    }

    await redColor.selectOption("Red");
    await greenColor.selectOption(value = "green")
    await blueColor.selectOption({index : 1});
    await animalDog.selectOption("Dog");
    await datePickerOne.fill("02/04/1995");
    await datePickerTwo.fill("04/02/1995")

    await page.pause();
})