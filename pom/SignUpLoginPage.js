import BasePage from "./BasePage";
import {signUpLoginPageLocators} from "../locators/selectors";
import AccountInformationPage from "./AccountInformationPage";
import AccountCreatedPage from "./AccountCreatedPage";
import {expect} from "@playwright/test";

class SignUpLoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.newUserForm = page.locator(signUpLoginPageLocators.newUserFormLocator)
        this.loginToYourAccountForm = page.locator(signUpLoginPageLocators.loginToYourAccountFormLocator)
        this.nameInput = page.locator(signUpLoginPageLocators.nameInputLocator)
        this.emailInput = page.locator(signUpLoginPageLocators.emailInputLocator)
        this.signUpButton = page.locator(signUpLoginPageLocators.signUpLoginButtonLocator)
        this.emailLoginInput = page.locator(signUpLoginPageLocators.emailLoginInputLocator)
        this.passwordLoginInput = page.locator(signUpLoginPageLocators.passwordLoginInputLocator)
        this.loginButton = page.locator(signUpLoginPageLocators.loginButtonLocator)
        this.errorMessage = page.getByText(signUpLoginPageLocators.errorMsgLocator)
        this.errorMsgEmailAlreadyExist = page.getByText(signUpLoginPageLocators.errorMsgEmailAlreadyExistLocator)
    }

    async isNewUserFormDisplayed() {
        await this.isVisible(this.newUserForm)
    }

    async isLoginToYourAccountDisplayed() {
        await this.isVisible(this.loginToYourAccountForm)
    }

    async doNewUserSignUp(user, email) {
        console.log(" =====> User Send Keys to Name Input: {} <===== ", user)
        await this.nameInput.fill(user)

        console.log(" =====> User Send Keys to Email Input: {} <===== ", email);
        await this.emailInput.fill(email)

        console.log(" =====> User Clicks In The Sign Up Button <===== ")
        await this.clickOnWebElement(this.signUpButton)

        console.log(" =====> User Navigates On The New 'AccountInformationPage' <===== ")
        return new AccountInformationPage(this.page)
    }

    async doLoginSuccess(email, password) {
        console.log("User Types the Email Into Input: {} <===== ", email)
        await this.emailLoginInput.fill(email)

        console.log("User Types the Password Into Input: {} <===== ", password)
        await this.passwordLoginInput.fill(password)

        console.log("User Clicks On The 'Login' Button <===== ")
        await this.loginButton.click()

        console.log(" =====> User Navigates On The New 'AccountCreatedPage' <===== ")
        return new AccountCreatedPage(this.page)
    }

    async doLoginFailure(email, password) {
        console.log("User Types the Email Into Input: {} <===== ", email)
        await this.emailLoginInput.fill(email)

        console.log("User Types the Password Into Input: {} <===== ", password)
        await this.passwordLoginInput.fill(password)

        console.log("User Clicks On The 'Login' Button <===== ")
        await this.loginButton.click()
    }

    async verifyErrorMessage() {

        const errorMsg = await this.errorMessage
        const errorMsgTxt = "Your email or password is incorrect!"

        console.log(`Verifying Error Message: '${errorMsgTxt}'`)
        await expect(errorMsg).toContainText(errorMsgTxt)
    }

    async verifyErrorMessageEmailAlreadyExist() {

        const errorMsg = await this.errorMsgEmailAlreadyExist
        const errorMsgTxt = "Email Address already exist!"

        console.log(`Verifying Error Message: '${errorMsgTxt}'`)
        await expect(errorMsg).toContainText(errorMsgTxt)
    }
}

export default SignUpLoginPage;