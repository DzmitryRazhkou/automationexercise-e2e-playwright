import BasePage from "./BasePage";
import {accountInformationPageLocators} from "../locators/selectors";
import AccountCreatedPage from "./AccountCreatedPage";

class AccountInformationPage extends BasePage {
    constructor(page) {
        super(page);
        this.enterAccountInfo = this.page.locator(accountInformationPageLocators.enterAccountInfoLocator);
        this.mrRadioButton = this.page.locator(accountInformationPageLocators.mrRadioButtonLocator);
        this.msRadioButton = this.page.locator(accountInformationPageLocators.msRadioButtonLocator);
        this.pswInput = this.page.locator(accountInformationPageLocators.pswInputLocator);
        this.dayDOB = this.page.locator(accountInformationPageLocators.dayDOBLocator);
        this.monthDOB = this.page.locator(accountInformationPageLocators.monthDOBLocator);
        this.yearDOB = this.page.locator(accountInformationPageLocators.yearDOBLocator);
        this.newsLetterCheckBox = this.page.locator(accountInformationPageLocators.newsLetterCheckBoxLocator);
        this.specialOffersCheckBox = this.page.locator(accountInformationPageLocators.specialOffersCheckBoxLocator);
        this.firstNameInput = this.page.locator(accountInformationPageLocators.firstNameInputLocator);
        this.lastNameInput = this.page.locator(accountInformationPageLocators.lastNameInputLocator);
        this.companyInput = this.page.locator(accountInformationPageLocators.companyInputLocator);
        this.addressFirstLineInput = this.page.locator(accountInformationPageLocators.addressFirstLineInputLocator);
        this.addressSecondLineInput = this.page.locator(accountInformationPageLocators.addressSecondLineInputLocator);
        this.countryInput = this.page.locator(accountInformationPageLocators.countryInputLocator);
        this.stateInput = this.page.locator(accountInformationPageLocators.stateInputLocator);
        this.cityInput = this.page.locator(accountInformationPageLocators.cityInputLocator);
        this.zipCodeInput = this.page.locator(accountInformationPageLocators.zipCodeInputLocator);
        this.mobilePhoneInput = this.page.locator(accountInformationPageLocators.mobilePhoneInputLocator);
        this.createAccountInfo = this.page.locator(accountInformationPageLocators.createAccountInfoLocator);
    }

    async isEnterAccountInformationVisible() {
        await this.isVisible(this.enterAccountInfo)
    }

    async selectRandomGender() {
        const choice = Math.floor(Math.random() * 2)

        if (choice === 0) {
            this.mrRadioButton.click();
            console.log("User Checks The 'Mr'. ")
        } else {
            this.msRadioButton.click();
            console.log("User Checks The 'Ms'. ")
        }
    }

    async doSelectDOB() {
        const day = this.generateDay()
        console.log("User chooses DAY:", day)
        await this.dayDOB.selectOption(day)

        const month = this.generateMonth()
        console.log("User chooses MONTH:", month)
        await this.monthDOB.selectOption(month)

        const year = this.generateYear()
        console.log("User chooses YEAR:", year)
        await this.yearDOB.selectOption(year)
    }

    async doEnterPsw(psw) {
        this.pswInput.fill(psw)
    }

    async doCheckBoxes() {
        console.log("User Checks The 'News Letter Checkbox'. ")
        await this.newsLetterCheckBox.check()

        console.log("User Checks The 'Special Offers Checkbox'. ")
        await this.specialOffersCheckBox.check()
    }

    async doAddressInformation(firstName, lastName, company, addressFirstLine, addressSecondLine, state, city, zipCode, phoneNumber) {

        console.log("User Fills The 'FirstName'. ")
        await this.firstNameInput.fill(firstName)

        console.log("User Fills The 'LastName'. ")
        await this.lastNameInput.fill(lastName)

        console.log("User Fills The 'Company Name'. ")
        await this.companyInput.fill(company)

        console.log("User Fills The 'Address First Line'. ")
        await this.addressFirstLineInput.fill(addressFirstLine)

        console.log("User Fills The 'Address Seconds Line'. ")
        await this.addressSecondLineInput.fill(addressSecondLine)

        console.log("User Fills The 'USA'. ")
        await this.countryInput.selectOption("United States")

        console.log("User Fills The US 'State'. ")
        await this.stateInput.fill(state)

        console.log("User Fills The US 'City'. ")
        await this.cityInput.fill(city)

        console.log("User Fills The US 'ZipCode'. ")
        await this.zipCodeInput.fill(zipCode)

        console.log("User Fills The US 'Phone Number'. ")
        await this.mobilePhoneInput.fill(phoneNumber)

        console.log("User Clicks The US 'Create Account Info' Button. ")
        await this.createAccountInfo.click();

        console.log("Navigates The New 'AccountCreatedPage'. ")
        return new AccountCreatedPage(this.page)
    }
}

export default AccountInformationPage;