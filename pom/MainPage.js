import BasePage from "./BasePage";
import SignUpLoginPage from "./SignUpLoginPage";
import {mainPageLocators} from "../locators/selectors";
import AccountCreatedPage from "./AccountCreatedPage";

class MainPage extends BasePage {
    constructor(page) {
        super(page);
        this.logo = page.locator(mainPageLocators.logoLocator)
        this.signUpLoginButton = page.locator(mainPageLocators.signUpLoginButtonLocator)
        this.deleteButton = page.locator(mainPageLocators.deleteButtonLocator)
    }

    async isLogoDisplayed() {
        await this.isVisible(this.logo)
    }

    async doClickOnSignUpLoginButton() {
        console.log("User Clicks On The 'SIGNUP_LOGIN_BUTTON'")
        await this.clickOnWebElement(this.signUpLoginButton)

        console.log("User Navigates On The new 'SignUpLoginPage'")
        return new SignUpLoginPage(this.page)
    }

    async doClickOnDeleteButton() {
        console.log("User Click On the 'Delete' button");
        await this.deleteButton.click();

        console.log("User Navigates On The new 'AccountCreatedPage'")
        return new AccountCreatedPage(this.page)
    }
}

export default MainPage;