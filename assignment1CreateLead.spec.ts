import {test, expect} from "@playwright/test"

test("learn PW locators",async ({page}) => {

await page.goto('https://login.salesforce.com/?login=1')

await expect(page.getByAltText('Salesforce login')).toBeVisible()

await page.getByRole('textbox',{name:'Username'}).fill('saailakshmi.v.2e79ef09368f@agentforce.com')

await page.getByRole('button',{name:"Log In"}).click()

await page.getByRole('textbox', {name:"Password"}).fill('Welcome@123')

await page.getByRole('button',{name:"Log In"}).click()

await expect(page.getByTitle('App Launcher')).toBeVisible({ timeout:60000 });

//await page.context().storageState({ path: "storager/storageState.json" })

await page.getByTitle('App Launcher').click()

await expect(page.getByRole('button', {name: "View All Applications"})).toBeVisible({ timeout:100000 });

await page.getByRole('button', {name: "View All Applications"}).click()

await expect(page.locator('(//p[@style="display: inline"])[10]')).toBeVisible({ timeout:100000 });

await page.locator('//a[@title="Leads"]').click()

await page.getByRole('button',{name:"New"}).click()

await expect(page.getByRole('dialog',{name:"New Lead"})).toBeVisible()

//select salutation

await page.getByRole('combobox',{name:"Salutation"}).selectOption("Mrs.")

await page.getByPlaceholder('Last Name').nth(1).fill("Sam")

await page.getByRole('textbox', {name:"Company"}).fill("Testleaf")

await page.getByRole('button',{name:"Save"}).click()

await expect(page.getByText("Mrs. Sam")).toBeVisible()

});

