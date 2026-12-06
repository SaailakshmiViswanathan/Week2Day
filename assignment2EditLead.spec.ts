import {test} from "@playwright/test"

test ("crm sfa", async ({page}) => {

    await page.goto("https://leaftaps.com/opentaps/control/main")

    await page.locator('//input[@id="username"]').fill('democsr2')

    await page.locator('//input[@id="password"]').fill('crmsfa')

    await page.getByRole('button', {name:"Login"}).click()

    await page.locator('//div[contains(@class,"crmsfa")]').click()

    await page.locator('//a[@href="/crmsfa/control/leadsMain"]').click()

    await page.locator('//div[@id="ext-gen533"]').click()

    await page.locator('(//input[@name="companyName"])[1]').fill('Testleaf')

    await page.getByRole('textbox', {name:"First name:"}).fill('Saai')

    await page.getByRole('textbox', {name:"Last name:"}).fill('Lakshmi')

    await page.getByRole('button',{name:"Create Lead"}).click()

    await page.getByRole('link', {name:"Edit"}).click()

    await page.locator('//input[@id="updateLeadForm_companyName"]').clear()

    await page.locator('(//input[@name="companyName"])[2]').fill('Test')

    await page.getByRole('button', {name:"Update"}).click()


})