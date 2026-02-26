export const mainPageLocators = {
    logoLocator: "//img[@src='/static/images/home/logo.png']",
    signUpLoginButtonLocator: "//a[@href='/login']",
    deleteButtonLocator: "//a[@href='/delete_account']",
}

export const signUpLoginPageLocators = {

    newUserFormLocator: "//div[@class='signup-form']",
    nameInputLocator: "//input[@data-qa='signup-name']",
    emailInputLocator: "//input[@data-qa='signup-email']",
    signUpLoginButtonLocator: "//button[@data-qa='signup-button']",
}

export const accountInformationPageLocators = {

    enterAccountInfoLocator: "//div[@class='login-form']",
    mrRadioButtonLocator: "//label[@for='id_gender1']",
    msRadioButtonLocator: "//label[@for='id_gender2']",
    pswInputLocator: "//input[@id='password']",
    dayDOBLocator: "//select[@id='days']",
    monthDOBLocator: "//select[@id='months']",
    yearDOBLocator: "//select[@id='years']",
    newsLetterCheckBoxLocator: "//input[@id='newsletter']",
    specialOffersCheckBoxLocator: "//input[@id='optin']",

    firstNameInputLocator: "//input[@id='first_name']",
    lastNameInputLocator: "//input[@id='last_name']",
    companyInputLocator: "//input[@id='company']",
    addressFirstLineInputLocator: "//input[@id='address1']",
    addressSecondLineInputLocator: "//input[@id='address2']",
    countryInputLocator: "//select[@data-qa='country']",
    stateInputLocator: "//input[@id='state']",
    cityInputLocator: "//input[@id='city']",
    zipCodeInputLocator: "//input[@id='zipcode']",
    mobilePhoneInputLocator: "//input[@id='mobile_number']",
    createAccountInfoLocator: "//button[@data-qa='create-account']",
}

export const accountCreatedPageLocators = {

    accountCreatedLabelLocator: "//h2[@data-qa='account-created']",
    continueButtonLocator: "//a[@data-qa='continue-button']",
    accountDeletedLocator: "//b[contains(text(),'Account Deleted!')]",
}