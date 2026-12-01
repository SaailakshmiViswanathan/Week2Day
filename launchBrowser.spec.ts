// 1. Load Red Bus in an Edge browser instance and verify the page title and URL.
// 2. Load Flipkart in a Webkit browser instance and verify the page title and URL.

import {chromium, webkit, test} from "@playwright/test"

test('Launch browser',async () => {

let edgeBrowser=await chromium.launch({headless:false,channel:"msedge"})

let edgeContext=await edgeBrowser.newContext()

let Page =await edgeContext.newPage()

await Page.goto('https://www.redbus.in')

await Page.waitForTimeout(3000)

let webkitBrowser=await webkit.launch({headless:false,channel:"webkit"})

let webkitContext=await edgeBrowser.newContext()

let webkitPage =await webkitContext.newPage()

await webkitPage.goto('https://www.flipkart.com')

await webkitPage.waitForTimeout(3000)
  
})

