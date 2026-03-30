export const mainPageLocators = {
    logoLocator: "//img[@src='/static/images/home/logo.png']",
    signUpLoginButtonLocator: "//a[@href='/login']",
    contactUsButtonLocator: "//a[@href='/contact_us']",
    deleteButtonLocator: "//a[@href='/delete_account']",
    productsButtonLocator: "//a[@href='/products']",
    logOutButtonLocator: "//a[@href='/logout']",
    cartButtonLocator: "View Cart",
}

export const signUpLoginPageLocators = {

    // New User Sign Up!:
    newUserFormLocator: "//div[@class='signup-form']",
    loginToYourAccountFormLocator: "//div[@class='login-form']",
    nameInputLocator: "//input[@data-qa='signup-name']",
    emailInputLocator: "//input[@data-qa='signup-email']",
    signUpLoginButtonLocator: "//button[@data-qa='signup-button']",

    // Login To Your Account:
    emailLoginInputLocator: "//input[@data-qa='login-email']",
    passwordLoginInputLocator: "//input[@data-qa='login-password']",
    loginButtonLocator: "//button[@data-qa='login-button']",
    errorMsgLocator: "Your email or password is incorrect!",
    errorMsgEmailAlreadyExistLocator: "Email Address already exist!"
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

export const contactUsPageLocators = {

    getInTouchLabelLocator: "Get In Touch",
    nameInputLocator: "input[data-qa='name']",
    emailInputLocator: "input[data-qa='email']",
    subjectInputLocator: "input[data-qa='subject']",
    messageInputLocator: "[data-qa='message']",
    uploadFileLocator: "input[name='upload_file']",
    submitButtonLocator: "input[data-qa='submit-button']"
}

export const productsPageLocators = {

    allProductsLabelLocator: "All Products",
    allProductsListLocator: "//div[@class='product-image-wrapper']/div/div/img",
    allProductWrapperLocator: "//div[@class='choose']/ul/li/a",
    productDetailsLocator: "//div[@class='product-details']",
    productInfoLocator: "//div[@class='product-information']",
    productSearchInputLocator: "Search Product",
    submitSearchLocator: "//button[@id='submit_search']",
    searchedProductLocator: "//div[@class='single-products']"
}

export const cartPageLocators = {

    subscriptionLabelLocator: "Subscription",
    yourEmailAddressInputLocator: "Your email address",
    arrowIconButtonLocator: "//button[@id='subscribe']",
    successfullySubscribedErrorMsgLocator: "You have been successfully subscribed!"
}