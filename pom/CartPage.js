import BasePage from "./BasePage";
import {cartPageLocators} from "../locators/selectors";
import {expect} from "@playwright/test";

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.subscriptionLabel = page.getByText(cartPageLocators.subscriptionLabelLocator)
        this.yourEmailAddressInput = page.getByPlaceholder(cartPageLocators.yourEmailAddressInputLocator)
        this.arrowIconButton = page.locator(cartPageLocators.arrowIconButtonLocator)
        this.successfullySubscribedErrorMsg = page.getByText(cartPageLocators.successfullySubscribedErrorMsgLocator)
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
}

export default CartPage