import BasePage from "./BasePage";
import {cartPageLocators} from "../locators/selectors";
import {expect} from "@playwright/test";
import SignUpLoginPage from "./SignUpLoginPage";
import PaymentPage from "./PaymentPage";

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.subscriptionLabel = page.getByText(cartPageLocators.subscriptionLabelLocator)
        this.yourEmailAddressInput = page.getByPlaceholder(cartPageLocators.yourEmailAddressInputLocator)
        this.arrowIconButton = page.locator(cartPageLocators.arrowIconButtonLocator)
        this.successfullySubscribedErrorMsg = page.getByText(cartPageLocators.successfullySubscribedErrorMsgLocator)
        this.cartProductDescription = page.locator(cartPageLocators.cartProductDescriptionLocator)
        this.cartProductPrice = page.locator(cartPageLocators.cartProductPriceLocator)
        this.cartProductQuantity = page.locator(cartPageLocators.cartProductQuantityLocator)
        this.registerLoginButtonCheckoutForm = page.locator(cartPageLocators.registerLoginButtonCheckoutFormLocator)
        this.proceedToCheckoutButton = page.getByText(cartPageLocators.proceedToCheckoutButtonLocator)
        this.orderMessageInput = page.locator(cartPageLocators.orderMessageInputLocator)
        this.placeOrderButton = page.locator(cartPageLocators.placeOrderButtonLocator)
    }

    async isSubscriptionLabelDisplayed() {

        console.log(" =====> User Validates On The 'Subscription' Label is Visible <===== ")
        await this.isVisible(this.subscriptionLabel)
    }

    async doTypeEmailForSubscription(subscriptionEmail) {

        console.log(" =====> User Types Email For Subscription <===== ")
        await this.yourEmailAddressInput.fill(subscriptionEmail)

        console.log(" =====> User Clicks On The 'Arrow Icon' Button is Visible <===== ")
        await this.arrowIconButton.click()

        console.log(" =====> User Validates The Error Message 'You have been successfully subscribed!' <===== ")
        await expect(await this.successfullySubscribedErrorMsg).toContainText('You have been successfully subscribed!')
    }

    async doVerifyPricesQuantityTotalPrice() {

        console.log(" =====> User Validates The Cart Product Description' <===== ")
        await expect(await this.cartProductDescription).toHaveText(["Blue Top", "Men Tshirt"])

        console.log(" =====> User Validates The Cart Product Price <===== ")
        await expect(await this.cartProductPrice).toHaveText(["Rs. 500", "Rs. 400"])

        console.log(" =====> User Validates The Cart Product Quantity <===== ")
        await expect(await this.cartProductQuantity).toHaveText(["1", "1"])
    }

    async doClickRegisterLoginButton() {
        console.log(`=====> User Clicks On The 'Register | Login' Button In The Checkout Form <===== `)
        await this.registerLoginButtonCheckoutForm.click()

        console.log("User Navigates On The new 'SignUpLoginPage'")
        return new SignUpLoginPage(this.page)
    }

    async doClickProceedToCheckoutButton() {
        console.log(`=====> User Clicks On The 'Proceed To Checkout' Button <===== `)
        await this.proceedToCheckoutButton.click()
    }

    async doTypeOrderMessage(msg) {
        console.log(`=====> User Types Order Message Into 'Order Message' Input : {} <===== `, msg)
        await this.orderMessageInput.fill(msg)
    }

    async doClickPlaceOrder() {
        console.log(`=====> User Clicks On The 'Place Order' Button <===== `)
        await this.placeOrderButton.click()

        console.log("User Navigates On The new 'PaymentPage'")
        return new PaymentPage(this.page)
    }
}

export default CartPage