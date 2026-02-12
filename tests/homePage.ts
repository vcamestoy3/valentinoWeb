import { type Locator, type Page } from '@playwright/test';

export class homePage{
    readonly bannerTitle: Locator;
    readonly shopButton: Locator;
    readonly ourStoryButton: Locator;
    readonly shopPageTitle: Locator;
    readonly ourStoryPageTitle: Locator;

    constructor (page:Page){
        this.bannerTitle = page.locator('h1.text-5xl');
        this.shopButton = page.getByRole('button', {name: 'Shop Coffe'});
        this.ourStoryButton = page.getByRole('button', {name: 'Our Story'});
        this.shopPageTitle = page.locator('h1.text-4xl');
        this.ourStoryPageTitle = page.locator('p.text-xl');
    }

    async getBannerTitleTex(){
        const extratedText: string = await this.bannerTitle.innerText();
        console.log(extratedText);
        return extratedText
    }

    async clickShopButton (){
        this.shopButton.click();
    }

    async getShopTitleTex(){
        return await this.shopPageTitle.innerText()
    }

    
    

}

