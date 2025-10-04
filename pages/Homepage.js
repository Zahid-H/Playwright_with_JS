class Homepage{
    constructor(page){
        this.page = page;
        this.menu = "//img[@alt='menu']"
        this.logoutoption = "//button[@class='nav-menu-item']"
    }
    async logoutfromapplication(){
        await this.page.click(this.menu)
        await this.page.click(this.logoutoption)
    }
}

module.exports = Homepage;