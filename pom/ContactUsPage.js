import BasePage from "./BasePage";
import {contactUsPageLocators} from "../locators/selectors";
import SignUpLoginPage from "./SignUpLoginPage";

class ContactUsPage extends BasePage {
    constructor(page) {
        super(page);
        this.getInTouchLabel = page.getByText(contactUsPageLocators.getInTouchLabelLocator);
        this.nameInput = page.locator(contactUsPageLocators.nameInputLocator);
        this.emailInput = page.locator(contactUsPageLocators.emailInputLocator);
        this.subjectInput = page.locator(contactUsPageLocators.subjectInputLocator);
        this.messageInput = page.locator(contactUsPageLocators.messageInputLocator);
        this.uploadFile = page.locator(contactUsPageLocators.uploadFileLocator);
        this.submitButton = page.locator(contactUsPageLocators.submitButtonLocator);
    }

    async isGetInTouchDisplayed() {
        await this.isVisible(this.getInTouchLabel)
    }

    async doEnterNameEmailSubjectAndMessage(name, email, subject, message) {

        console.log("User Types the Name Into Input: {} <===== ", name)
        await this.nameInput.fill(name)

        console.log("User Types the Email Into Input: {} <===== ", email)
        await this.emailInput.fill(email)

        console.log("User Types the Subject Into Input: {} <===== ", subject)
        await this.subjectInput.fill(subject)

        console.log("User Types the Message Into Input: {} <===== ", message)
        await this.messageInput.fill(message)
    }

    async doUploadFile(filePath) {

        console.log("User Uploads the File With Path: {} <===== ", filePath)
        await this.uploadFile.setInputFiles(filePath);
    }

    async doClickOnSubmitButton() {
        console.log("User Clicks On The 'SUBMIT_UPLOADED_FILE_BUTTON'")
        await this.clickOnWebElement(this.submitButton)

        // console.log("User Navigates On The new 'SignUpLoginPage'")
        // return new SignUpLoginPage(this.page)
    }


}

export default ContactUsPage;