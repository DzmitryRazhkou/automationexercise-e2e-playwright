import BasePage from "./BasePage";
import {paymentPageLocators} from "../locators/selectors";
import {expect} from "@playwright/test";

class PaymentPage extends BasePage {
    constructor(page) {
        super(page);
        this.paymentLabel = page.locator(paymentPageLocators.paymentLabelLocator)
        this.nameOnCardInput = page.locator(paymentPageLocators.nameOnCardInputLocator)
        this.cartNumberInput = page.locator(paymentPageLocators.cartNumberInputLocator)
        this.cvcInput = page.locator(paymentPageLocators.cvcInputLocator)
        this.expiryMonthInput = page.locator(paymentPageLocators.expiryMonthInputLocator)
        this.expiryYearInput = page.locator(paymentPageLocators.expiryYearInputLocator)
        this.payButton = page.locator(paymentPageLocators.payButtonLocator)
        this.orderPlacedMessage = page.locator(paymentPageLocators.orderPlacedMessageLocator)
        this.successMessage = page.locator(paymentPageLocators.successMessageLocator)
    }

    async isPaymentLabelDisplayed() {

        console.log(" =====> User Validates On The 'Payment' Label is Visible <===== ")
        await this.isVisible(this.paymentLabel)
    }

    async doFillOutPaymentInfo(nameOnCard, cardNumber, cvc, expiry) {
        const expiryMonth = expiry.trim().split("/")[0]
        const expiryYear = expiry.trim().split("/")[1]

        console.log("User Types Card's Name: {}", nameOnCard);
        await this.nameOnCardInput.fill(nameOnCard)

        console.log("User Types Card Number: {}", cardNumber);
        await this.cartNumberInput.fill(cardNumber)

        console.log("User Types CVC: {}", cvc);
        await this.cvcInput.fill(cvc)

        console.log("User Types Expiry Month: {}", expiryMonth);
        await this.expiryMonthInput.fill(expiryMonth)

        console.log("User Types Expiry Year: {}", expiryYear);
        await this.expiryYearInput.fill(expiryYear)
    }

    async doClickPayAndConfirmOrder() {
        console.log("User Clicks On The 'Pay and Confirm Order' Button. ");
        await this.payButton.click();
    }

    async isYourOrderHasBeenPlacedSuccessfully() {

        console.log(" =====> User Validates The Success Message 'Order Placed!' <===== ")
        await expect(await this.orderPlacedMessage).toContainText('Order Placed!')

        console.log(" =====> User Validates The Success Message 'Congratulations! Your order has been confirmed!' <===== ")
        await expect(await this.successMessage).toContainText('Congratulations! Your order has been confirmed!')
    }
}

export default PaymentPage;