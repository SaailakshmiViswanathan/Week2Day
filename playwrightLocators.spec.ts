import {test, expect} from "@playwright/test"

test ("playwright locators", async ({page}) => {

    await page.goto('https://parabank.parasoft.com/parabank/index.htm')

    //getByRole()
    
    await expect(page.getByRole('link',{name:"Forgot login info?"})).toBeVisible();

    //getByTitle()

    await expect(page.getByTitle('ParaBank')).toBeVisible()

    //getByText()

    await page.getByText('Locations').nth(0).click();

    //getByRole() -- I am not able to find using getbyrole, locator is failing , need your assistance for finding this
    await page.locator('svg').nth(1).click();

    //getByPlaceholder()--I am not able to find using getbyrole, locator is failing, need your assistance for finding this

    await page.locator('input[name="search"]').fill('chennai');

    await page.waitForTimeout(3000)

})

