import {expect} from "@playwright/test";

class BasePage {

    constructor(page) {
        this.page = page;
    }

    async navigateToMainPageURL() {
        console.log("Navigate To URL 'http://automationexercise.com'");
        await this.page.goto("http://automationexercise.com", {timeout: 10000});
    }

    async verifyURL(url) {
        await expect(await this.page).toHaveURL(url)
    }

    async verifyTitlePage(pageTitle) {
        await expect(await this.page).toHaveTitle(pageTitle)
        console.log(" =====> " + pageTitle + " <===== ")
    }

    async clickOnWebElement(target, timeout = 5000) {
        const locator = typeof target === 'string' ? this.page.locator(target) : target;
        try {
            console.log(`Clicking to ${locator} to ${target}!`);
            await locator.click({timeout});
        } catch (e) {
            throw new Error(`Click failed (${timeout}ms): ${e.message}`);
        }
    }

    async fillElementInout(selector, value) {
        await this.page.fill(selector, value);
    }

    async isVisible(locator) {
        console.log(`isVisible: ${locator}`);
        await expect(await locator).toBeVisible();
    }

    async waitForWebElement(selector, timeout = 5000, state = 'visible') {
        const $el = await this.page.locator(selector);
        await $el.waitFor([state, timeout]);
    }

    async generateEmailAddress(fullName) {
        const emailDomain = ["@yahoo.com", "@gmail.com", "@outlook.com", "@icloud.com", "@protonmail.com", "@aol.com"]
        const randomIndex = Math.floor(Math.random() * emailDomain.length)
        const emailAddress = fullName.toLowerCase().replace(/\s+/g, "")
        return `${emailAddress}${emailDomain[randomIndex]}`
    }

    async generateDay() {
        return Math.floor(Math.random() * 28) + 1
    }

    async generateMonth() {
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        return Math.floor(Math.random() * monthNames.length)
    }

    async generateYear() {
        const currentYear = new Date().getFullYear()
        const minYear = currentYear - 100;
        return Math.floor(Math.random() * (currentYear - minYear + 1) + minYear)
    }
}

export default BasePage;