import BasePage from "./BasePage";
import {signUpLoginPageLocators} from "../locators/selectors";
import AccountInformationPage from "./AccountInformationPage";

class SignUpLoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.newUserForm = page.locator(signUpLoginPageLocators.newUserFormLocator)
        this.nameInput = page.locator(signUpLoginPageLocators.nameInputLocator)
        this.emailInput = page.locator(signUpLoginPageLocators.emailInputLocator)
        this.signUpButton = page.locator(signUpLoginPageLocators.signUpLoginButtonLocator)
    }

    async isNewUserFormDisplayed()  {
        await this.isVisible(this.newUserForm)
    }

    async doNewUserSignUp(user, email) {
        console.log(" =====> User Send Keys to Name Input: {} <===== ", user)
        await this.nameInput.fill(user)

        console.log(" =====> User Send Keys to Email Input: {} <===== ", email);
        await this.emailInput.fill(email)

        console.log(" =====> User Clicks In The Sign Up Button <===== ")
        await this.clickOnWebElement(this.signUpButton)

        return new AccountInformationPage(this.page)
    }
}

export default SignUpLoginPage;