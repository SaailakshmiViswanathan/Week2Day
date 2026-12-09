import {test, expect} from '@playwright/test'

test('Assertions', async ({page}) => {

    //Navigate to the page:

    await page.goto('https://leafground.com/input.xhtml')

    //Locate the textbox with placeholder "Disabled".

    await expect(page.getByPlaceholder("Disabled")).toBeDisabled()

    console.log("Disable Assertion completed");
    
    //Locate another textbox (example: the one with placeholder "Username").

    await expect(page.getByRole('textbox', {name:"Username"})).toBeEditable()

    console.log("Editable assertion completed");

    //Type your name into the textbox.

    await page.getByRole('textbox', {name:"Username"}).fill('Saai')

    //Pick a textbox that is not disabled.

    await expect.soft(page.getByPlaceholder('Your email and tab')).toBeDisabled()

    console.log("Assertion completed");
    
    //Choose a textbox (any enabled one) and Enter a new value (Ex: "Playwright Learning")

    await page.getByPlaceholder('About yourself').fill("Playwright Learning")



})