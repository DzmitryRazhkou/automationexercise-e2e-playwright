import {expect} from "@playwright/test";
import {productsPageLocators} from "../locators/selectors";
import BasePage from "./BasePage";
import CartPage from "./CartPage";

class ProductsPage extends BasePage {
    constructor(page) {
        super(page);
        this.allProductsLabel = page.getByText(productsPageLocators.allProductsLabelLocator)
        this.allProductsList = page.locator(productsPageLocators.allProductsListLocator)
        this.allProductWrapper = page.locator(productsPageLocators.allProductWrapperLocator)
        this.productDetails = page.locator(productsPageLocators.productDetailsLocator)
        this.productInfo = page.locator(productsPageLocators.productInfoLocator)
        this.productSearchInput = page.getByPlaceholder(productsPageLocators.productSearchInputLocator)
        this.submitSearch = page.locator(productsPageLocators.submitSearchLocator)
        this.searchedProduct = page.locator(productsPageLocators.searchedProductLocator).filter({hasText: "Rose Pink Embroidered Maxi Dress"})
        this.products = page.locator(productsPageLocators.productsLocator)
        this.addToCart = page.getByText(productsPageLocators.addToCartLocator)
        this.continueShoppingButton = page.getByRole("button", {name: productsPageLocators.continueShoppingButtonLocator})
        this.viewCartButton = page.getByText(productsPageLocators.viewCartButtonLocator)
        this.proceedToCheckoutButton = page.getByText(productsPageLocators.proceedToCheckoutButtonLocator)
    }

    async areAllProductsDisplayed() {

        console.log(" =====> User Validates On The 'All Products' Label is Visible <===== ")
        await this.isVisible(this.allProductsLabel)
    }

    async verifyProductsVisible() {
        const count = await this.allProductsList.count()
        console.log(`The Amount of The Web Elements is: ${count}.`)

        console.log(" =====> User Validates All Products Are Visible <===== ")
        for (let i = 0; i < await this.allProductsList.count(); i++) {
            await expect(await this.allProductsList.nth(i)).toBeVisible()
        }
    }

    async doClickOnTheFirstViewProduct() {

        console.log(" =====> User Clicks On The 'View Product' First Product <===== ")
        await this.allProductWrapper
            .filter({has: this.page.getByText('View Product')})
            .first().click()
    }

    async isProductDetailsVisible() {

        console.log(" =====> User Validates The 'View Product' First Product is Visible <===== ")
        await this.isVisible(this.productDetails)
    }

    async doVerifyProductNameCategoryPriceAvailabilityConditionBrand() {

        const productName = await this.productInfo
            .filter({has: this.page.getByText('Blue Top')})
        const categoryName = await this.productInfo
            .filter({hasText: 'Category: Women > Tops'})
        const price = await this.productInfo
            .filter({hasText: 'Rs. 500'})
        const availability = await this.productInfo
            .filter({hasText: 'Availability: In Stock'})
        const condition = await this.productInfo
            .filter({hasText: 'Condition: New'})
        const brand = await this.productInfo
            .filter({hasText: 'Brand: Polo'})

        console.log(" =====> User Sees The 'Product Name' is Visible <===== ")
        await expect(productName).toBeVisible()

        console.log(" =====> User Sees The 'Category Name' is Visible <===== ")
        await expect(categoryName).toBeVisible()

        console.log(" =====> User Sees The 'Price' is Visible <===== ")
        await expect(price).toBeVisible()

        console.log(" =====> User Sees The 'Availability' is Visible <===== ")
        await expect(availability).toBeVisible()

        console.log(" =====> User Sees The 'Condition' is Visible <===== ")
        await expect(condition).toBeVisible()

        console.log(" =====> User Sees The 'Brand' is Visible <===== ")
        await expect(brand).toBeVisible()
    }

    async doPerformSearch(productName) {

        console.log(" =====> User Types The Product Name Into Product Search Input <===== ")
        await this.productSearchInput.fill(productName)

        console.log(" =====> User Clicks On The 'Submit Search' Loop Icon <===== ")
        await this.submitSearch.click()
    }

    async validatedSearchedProduct(searchedProduct) {

        console.log(`=====> User Validates On The Searched Product {} <===== `, searchedProduct)
        await expect(await this.searchedProduct).toContainText(searchedProduct)
    }

    async doHoverClickAddToCart(index) {

        console.log(`=====> User Hovers On The ${index}-ish Product <===== `)
        await this.products.nth(index).hover()

        console.log(`=====> User Clicks On The ${index}-ish Product <===== `)
        await this.addToCart.nth(index).click({force: true})
    }

    async doClickContinueShoppingButton() {
        console.log(`=====> User Clicks On The 'Continue Shopping' Button <===== `)
        await this.continueShoppingButton.click()
    }

    async doClickOnViewCartButton() {
        console.log(`=====> User Clicks On The 'View Cart' Button <===== `)
        await this.viewCartButton.click()

        console.log("User Navigates On The new 'CartPage'")
        return new CartPage(this.page)
    }

    async doClickProceedToCheckoutButton() {
        console.log(`=====> User Clicks On The 'Proceed To Checkout' Button <===== `)
        await this.proceedToCheckoutButton.click()

        console.log("User Navigates On The new 'CartPage'")
        return new CartPage(this.page)
    }
}

export default ProductsPage;