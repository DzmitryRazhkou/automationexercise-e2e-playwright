import {chromium, test} from "@playwright/test";
import MainPage from "../pom/MainPage";
import SignUpLoginPage from "../pom/SignUpLoginPage";
import {customerInfo} from "../utils/dataSet";

const loginData = require("../fixture/login-data.json");
import AccountInformationPage from "../pom/AccountInformationPage";
import AccountCreatedPage from "../pom/AccountCreatedPage";
import ContactUsPage from "../pom/ContactUsPage";
import ProductsPage from "../pom/ProductsPage";
import CartPage from "../pom/CartPage";
import PaymentPage from "../pom/PaymentPage"

let page;
let context;
let browser;

const headless = false;

let mainPage;
let signUpLoginPage;
let accountInfoPage;
let accountCreatedPage;
let contactUsPage
let productsPage
let cartPage;
let paymentPage;

test.describe("Login Page", async () => {
    const blockedDomains = ['doubleclick.net', 'googlesyndication.com', 'googleadservices.com', 'adservice.google.com', 'adsystem.com', 'facebook.net', 'analytics'];

    test.beforeAll(async () => {
        browser = await chromium.launch({
            headless,
            args: ['--disable-notifications', '--disable-extensions', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--remote-allow-origins=*', ...(headless ? ['--window-size=1920,1080'] : [])]
        });
    });
    test.beforeEach(async () => {
        context = await browser.newContext({
            viewport: {width: 1920, height: 1000}, permissions: []
        });

        // Block ads/trackers for THIS test's context
        await context.route('**/*', route => {
            const url = route.request().url();
            if (blockedDomains.some(domain => url.includes(domain))) {
                return route.abort();
            }
            route.continue();
        });

        page = await context.newPage();
        mainPage = new MainPage(page);
        signUpLoginPage = new SignUpLoginPage(page);
        accountInfoPage = new AccountInformationPage(page)
        accountCreatedPage = new AccountCreatedPage(page)
        contactUsPage = new ContactUsPage(page)
        productsPage = new ProductsPage(page)
        cartPage = new CartPage(page)
        paymentPage = new PaymentPage(page)
    });
    test.afterEach(async () => {
        await context.close();
    });
    test.afterAll(async () => {
        await browser.close();
    });

    test("Test Case 1: Register User", async () => {

        const {
            fullName,
            psw,
            firstName,
            lastName,
            bookName,
            addressFirstLine,
            addressSecondLine,
            state,
            city,
            zipCode,
            phoneNumber
        } = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isNewUserFormDisplayed()
        await signUpLoginPage.doNewUserSignUp(fullName, email)

        await accountInfoPage.isEnterAccountInformationVisible()
        await accountInfoPage.selectRandomGender()
        await accountInfoPage.doEnterPsw(psw)
        await accountInfoPage.doSelectDOB()
        await accountInfoPage.doCheckBoxes()
        await accountInfoPage.doAddressInformation(firstName, lastName, bookName, addressFirstLine, addressSecondLine, state, city, zipCode, phoneNumber);

        await accountCreatedPage.isAccountCreatedVisible()
        await accountCreatedPage.doClickOnContinueButton()
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

        await mainPage.doClickOnDeleteButton()
        await accountCreatedPage.verifyAccountDeletedMsg()
        await accountCreatedPage.isContinueButtonVisible()
    })
    test("Test Case 2: Login User with correct email and password", async () => {

        const email = loginData.loginEmail
        const password = loginData.loginPsw
        const fullName = loginData.loginFullName

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isLoginToYourAccountDisplayed()
        await signUpLoginPage.doLoginSuccess(email, password)
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

    })
    test("Test Case 3: Login User with incorrect email and password", async () => {

        const {fullName, psw} = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isLoginToYourAccountDisplayed()
        await signUpLoginPage.doLoginFailure(email, psw)
        await signUpLoginPage.verifyErrorMessage()

    })
    test("Test Case 4: Logout User", async () => {

        const email = loginData.loginEmail
        const password = loginData.loginPsw
        const fullName = loginData.loginFullName

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isLoginToYourAccountDisplayed()
        await signUpLoginPage.doLoginSuccess(email, password)
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

        await mainPage.doClickOnLogOutButton()
        await signUpLoginPage.isNewUserFormDisplayed()
        await signUpLoginPage.isLoginToYourAccountDisplayed()
    })
    test("Test Case 5: Register User with existing email", async () => {

        const email = loginData.loginEmail
        const fullName = loginData.loginFullName

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isNewUserFormDisplayed()
        await signUpLoginPage.doNewUserSignUp(fullName, email)
        await signUpLoginPage.verifyErrorMessageEmailAlreadyExist()

    })
    test("Test Case 6: Contact Us Form", async () => {

        const {
            fullName, subject, msg
        } = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)
        const path = loginData.fileUploadPath

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnContactUsButton()

        await contactUsPage.isGetInTouchDisplayed()
        await contactUsPage.doEnterNameEmailSubjectAndMessage(fullName, email, subject, msg)
        await contactUsPage.doUploadFile(path)
    })
    test("Test Case 7: Verify All Products and product detail page", async () => {

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnProductsButton()
        await productsPage.areAllProductsDisplayed()
        await productsPage.verifyProductsVisible()
        await productsPage.doClickOnTheFirstViewProduct()
        await productsPage.isProductDetailsVisible()
        await productsPage.doVerifyProductNameCategoryPriceAvailabilityConditionBrand()
    })
    test("Test Case 8: Search Product", async () => {

        const productName = loginData.productName
        const searchedProduct = loginData.searchedProduct

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnProductsButton()
        await productsPage.areAllProductsDisplayed()
        await productsPage.verifyProductsVisible()
        await productsPage.doPerformSearch(productName)
        await productsPage.validatedSearchedProduct(searchedProduct)
    })
    test("Test Case 9: Verify Subscription in Cart page", async () => {

        const {fullName} = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnCartButton()
        await cartPage.isSubscriptionLabelDisplayed()
        await cartPage.doTypeEmailForSubscription(email)
    })
    test("Test Case 10: Add Products in Cart", async () => {

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnProductsButton()
        await productsPage.doHoverClickAddToCart(0)
        await productsPage.doClickContinueShoppingButton()
        await productsPage.doHoverClickAddToCart(2)
        await productsPage.doClickOnViewCartButton()
        await cartPage.doVerifyPricesQuantityTotalPrice()
    })
    test("Test Case 11: Place Order: Register while Checkout", async () => {

        const {
            fullName,
            psw,
            firstName,
            lastName,
            bookName,
            addressFirstLine,
            addressSecondLine,
            state,
            city,
            zipCode,
            phoneNumber,
            msg
        } = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)
        const creditCardNumber = loginData.creditCardNumber
        const cvc = loginData.cvc
        const expiry = loginData.expiryDate

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnProductsButton()
        await productsPage.doHoverClickAddToCart(0)
        await productsPage.doClickOnViewCartButton()
        await productsPage.doClickProceedToCheckoutButton()
        await cartPage.doClickRegisterLoginButton()

        await signUpLoginPage.isNewUserFormDisplayed()
        await signUpLoginPage.doNewUserSignUp(fullName, email)

        await accountInfoPage.isEnterAccountInformationVisible()
        await accountInfoPage.selectRandomGender()
        await accountInfoPage.doEnterPsw(psw)
        await accountInfoPage.doSelectDOB()
        await accountInfoPage.doCheckBoxes()
        await accountInfoPage.doAddressInformation(firstName, lastName, bookName, addressFirstLine, addressSecondLine, state, city, zipCode, phoneNumber);

        await accountCreatedPage.isAccountCreatedVisible()
        await accountCreatedPage.doClickOnContinueButton()
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

        await mainPage.doClickOnCartButton()
        await cartPage.doClickProceedToCheckoutButton()
        await cartPage.doTypeOrderMessage(msg)
        await cartPage.doClickPlaceOrder()
        await paymentPage.isPaymentLabelDisplayed()
        await paymentPage.doFillOutPaymentInfo(fullName, creditCardNumber, cvc, expiry)
        await paymentPage.doClickPayAndConfirmOrder()
        await paymentPage.isYourOrderHasBeenPlacedSuccessfully()

        await mainPage.doClickOnDeleteButton()
        await accountCreatedPage.verifyAccountDeletedMsg()
        await accountCreatedPage.isContinueButtonVisible()
    })
    test("Test Case 12: Place Order: Register before Checkout", async () => {

        const {
            fullName,
            psw,
            firstName,
            lastName,
            bookName,
            addressFirstLine,
            addressSecondLine,
            state,
            city,
            zipCode,
            phoneNumber,
            msg
        } = customerInfo()
        const email = await mainPage.generateEmailAddress(fullName)
        const creditCardNumber = loginData.creditCardNumber
        const cvc = loginData.cvc
        const expiry = loginData.expiryDate

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isNewUserFormDisplayed()
        await signUpLoginPage.doNewUserSignUp(fullName, email)

        await accountInfoPage.isEnterAccountInformationVisible()
        await accountInfoPage.selectRandomGender()
        await accountInfoPage.doEnterPsw(psw)
        await accountInfoPage.doSelectDOB()
        await accountInfoPage.doCheckBoxes()
        await accountInfoPage.doAddressInformation(firstName, lastName, bookName, addressFirstLine, addressSecondLine, state, city, zipCode, phoneNumber);

        await accountCreatedPage.isAccountCreatedVisible()
        await accountCreatedPage.doClickOnContinueButton()
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

        await mainPage.doClickOnProductsButton()
        await productsPage.doHoverClickAddToCart(0)
        await mainPage.doClickOnCartButton()
        await cartPage.doClickProceedToCheckoutButton()
        await cartPage.doTypeOrderMessage(msg)
        await cartPage.doClickPlaceOrder()
        await paymentPage.isPaymentLabelDisplayed()
        await paymentPage.doFillOutPaymentInfo(fullName, creditCardNumber, cvc, expiry)
        await paymentPage.doClickPayAndConfirmOrder()
        await paymentPage.isYourOrderHasBeenPlacedSuccessfully()

        await mainPage.doClickOnDeleteButton()
        await accountCreatedPage.verifyAccountDeletedMsg()
        await accountCreatedPage.isContinueButtonVisible()
    })
    test("Test Case 13: Place Order: Login before Checkout", async () => {

        const email = loginData.loginEmail
        const password = loginData.loginPsw
        const fullName = loginData.loginFullName
        const {msg} = customerInfo()
        const creditCardNumber = loginData.creditCardNumber
        const cvc = loginData.cvc
        const expiry = loginData.expiryDate

        await mainPage.navigateToMainPageURL()
        await mainPage.isLogoDisplayed()
        await mainPage.doClickOnSignUpLoginButton()

        await signUpLoginPage.isLoginToYourAccountDisplayed()
        await signUpLoginPage.doLoginSuccess(email, password)
        await accountCreatedPage.verifyTheLoggedInUsername(fullName)

        await mainPage.doClickOnProductsButton()
        await productsPage.doHoverClickAddToCart(0)
        await mainPage.doClickOnCartButton()
        await cartPage.doClickProceedToCheckoutButton()
        await cartPage.doTypeOrderMessage(msg)
        await cartPage.doClickPlaceOrder()
        await paymentPage.isPaymentLabelDisplayed()
        await paymentPage.doFillOutPaymentInfo(fullName, creditCardNumber, cvc, expiry)
        await paymentPage.doClickPayAndConfirmOrder()
        await paymentPage.isYourOrderHasBeenPlacedSuccessfully()
    })
})