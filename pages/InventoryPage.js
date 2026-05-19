export class InventoryPage {

    constructor(page) {
        this.page = page
        this.pageTitle = page.locator('.title');
        this.addTocartBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartButton = page.locator('.shopping_cart_link')
        this.cartCount = page.locator('.shopping_cart_badge');
    }

    async getPageTitle() {
        return await this.pageTitle.textContent();
    }

    async addFirstItemTocart() {
        await this.addTocartBtn.click();
    }

    async gotoCart() {
        await this.cartIcon.click();
    }
    async getCartCount() {
        return await this.cartCount.textContent();
    }
}