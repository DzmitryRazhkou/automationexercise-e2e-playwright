import BasePage from "./BasePage";
import {accountCreatedPageLocators} from "../locators/selectors";
import MainPage from "./MainPage";
import {expect} from "@playwright/test";

class AccountCreatedPage extends BasePage {
    constructor(page) {
        super(page);
        this.accountCreatedLabel = page.locator(accountCreatedPageLocators.accountCreatedLabelLocator)
        this.continueButton = page.locator(accountCreatedPageLocators.continueButtonLocator)
        this.accountDeleted = page.locator(accountCreatedPageLocators.accountDeletedLocator)
    }

    async isAccountCreatedVisible() {
        await this.isVisible(this.accountCreatedLabel);
    }

    async doClickOnContinueButton() {
        console.log("User Click On the 'Continue' button");
        await this.continueButton.click();

        console.log("Navigates The New 'MainPage'. ")
        return new MainPage(this.page)
    }

    async verifyTheLoggedInUsername(txt) {
        console.log("Receiving The 'Logged in as' Label")
        const loggedInAs = await this.page.getByText("Logged in as")

        console.log(`Verifying Logged in as: '${txt}'`)
        await expect(loggedInAs).toContainText(txt)
    }

    async verifyAccountDeletedMsg() {
        console.log("Receiving The 'Account Deleted' Label")
        const accountDeletedLabel = await this.accountDeleted

        console.log(`Verifying 'Account Deleted' as: 'ACCOUNT DELETED!'`)
        await expect(accountDeletedLabel).toHaveText("Account Deleted!")
    }

    async isContinueButtonVisible() {
        await this.isVisible(this.continueButton)
    }
}

export default AccountCreatedPage;