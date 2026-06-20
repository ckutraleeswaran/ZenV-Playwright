import{test,expect} from '@playwright/test';

import sauceLogin from './pages/sauceLogin.spec';
import data from './test-data/data.json';


for (let dat of data){
    test("End To End Test " + data.username,  async({page}) => {
        await page.goto("https://www.saucedemo.com/");
        let sauceDemo = new sauceLogin(page);
    });
}

    await sauceDemo.logIn(data.username,data.password);

