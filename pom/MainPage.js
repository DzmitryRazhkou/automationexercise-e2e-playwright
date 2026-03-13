import BasePage from "./BasePage";
import SignUpLoginPage from "./SignUpLoginPage";
import {mainPageLocators} from "../locators/selectors";
import AccountCreatedPage from "./AccountCreatedPage";
import ContactUsPage from "./ContactUsPage";

class MainPage extends BasePage {
    constructor(page) {
        super(page);
        this.logo = page.locator(mainPageLocators.logoLocator)
        this.signUpLoginButton = page.locator(mainPageLocators.signUpLoginButtonLocator)
        this.contactUsButton = page.locator(mainPageLocators.contactUsButtonLocator)
        this.deleteButton = page.locator(mainPageLocators.deleteButtonLocator)
        this.logOutButton = page.locator(mainPageLocators.logOutButtonLocator)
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

    async doClickOnLogOutButton() {
        console.log("User Click On the 'Logout' button");
        await this.logOutButton.click();

        console.log("User Navigates On The new 'SignUpLoginPage'")
        return new SignUpLoginPage(this.page)
    }

    async doClickOnContactUsButton() {
        console.log("User Clicks On The 'CONTACT_US_BUTTON'")
        await this.clickOnWebElement(this.contactUsButton)

        console.log("User Navigates On The new 'SignUpLoginPage'")
        return new ContactUsPage(this.page)
    }
}

export default MainPage;