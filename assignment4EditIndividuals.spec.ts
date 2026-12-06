import {test, expect} from "@playwright/test"

test("learn PW locators",async ({page}) => {

await page.goto('https://login.salesforce.com/?login=1')

await expect(page.getByAltText('Salesforce login')).toBeVisible()

await page.getByRole('textbox',{name:'Username'}).fill('saailakshmi.v.2e79ef09368f@agentforce.com')

await page.getByRole('button',{name:"Log In"}).click()

await page.getByRole('textbox', {name:"Password"}).fill('Welcome@123')

await page.getByRole('button',{name:"Log In"}).click()

// await page.waitForTimeout(80000)

await expect(page.getByTitle('App Launcher')).toBeVisible({ timeout:60000 });

//await page.context().storageState({ path: "storager/storageState.json" })

await page.getByTitle('App Launcher').click()

await expect(page.getByRole('button', {name: "View All Applications"})).toBeVisible({ timeout:100000 });

await page.getByRole('button', {name: "View All Applications"}).click()

await page.getByPlaceholder('Search apps or items...').fill('Individuals')

await page.locator('//span[@class="label-display"]').click()

await expect(page.getByRole('button', {name:"Automation"})).toBeVisible()

await page.getByRole('button', {name:"Show more actions"}).selectOption("Edit")

await page.getByRole('combobox',{name:"Salutation --None--"}).selectOption("Mr.")

await page.getByRole('button', {name:"First Name"}).fill("Sam")

await page.getByRole('button', {name:"Save"}).click()

await expect(page.getByRole('link', {name:"Sam Automation"})).toBeVisible()

});