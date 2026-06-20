class sauceDemo{

    constructor(page){
        this.page = page;
        this.user = page.locator("//input[@id='user-name']");
        this.pass = page.locator("//input[@id='password']");
        this.sub  = page.locator("//input[@id='login-button']");
    }

    async logIn(userName,password){
        await this.user.fill("userName");
        await this.pass.fill("password");
        await this.sub.click();
    }
}
export default sauceDemo;