import { test, expect } from "@playwright/test"
//1. Login to https://login.salesforce.com
let token: any;



test.use({

    storageState: 'Data/sflogin.json'
})

test('skip login using storage state', async ({ page, request }) => {

    await page.goto('https://orgfarm-f4e702e10b-dev-ed.develop.lightning.force.com/lightning/page/home')

    // Click on the App Launcher toggle button
    await page.getByTitle('App Launcher').click();
    // Click on the View All link
    await expect(page.getByRole('button', { name: 'View All Applications' })).toBeVisible();
    await page.getByRole('button', { name: 'View All Applications' }).click();
    // Type 'Dashboard' in the Searchbox and click on the link
    const appSearch = page.getByPlaceholder('Search apps or items...');
    await appSearch.fill('Dashboard');
    await page.locator('//span[@class="label-display"]').click();
    // Click on the New Dashboard button
    await page.locator('div[title="New Dashboard"]').click();
    // Switch to the iframe and perform actions inside it
    const frame1 = page.frameLocator('iframe[title="dashboard"]');
    // Type 'Salesforce Automation by Saranya' in the Dashboard Name field and click on the Create button
    await frame1.locator('#dashboardNameInput').fill('Salesforce Automation by Saranya');
    // Click on the Create button
    await frame1.locator('#submitBtn').click();
    // Click on the Save button
    await frame1.getByRole('button', { name: 'Save' }).click();

    //Create a GET call using the endpoint Url


    const response = await request.post("https://orgfarm-f4e702e10b-dev-ed.develop.my.salesforce.com/services/oauth2/token", {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        form: {
            client_id: "3MVG91oqviqJKoEG3Nkaej7v.GJ9x4Jsx6OS.mT2GVyiZ_7OD3V.cfiR27DX8L9.4iGca9IGFOhFzqCn.zDAM",
            client_secret: "AFE091B310F8FD577F516E35E94367980D63A07BFFA62B1E64C7786E146B25B1",
            grant_type: "client_credentials"



        }
    })
    const responseBody = await response.json();
    console.log(response);
    token = responseBody.access_token;
    console.log(token);
    const statusCode = response.status();
    console.log(statusCode);
    //Delete the dashboard using the ID

    const response1 = await request.get("https://orgfarm-f4e702e10b-dev-ed.develop.my.salesforce.com/services/data/v59.0/sobjects/Dashboard", {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    })
    const statusCode1 = response1.status();
    console.log(statusCode1);


    const response2 = await request.delete("https://orgfarm-f4e702e10b-dev-ed.develop.my.salesforce.com/services/data/v59.0/sobjects/Dashboard/01Zbm00000BWdKrEAL", {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    })
    const statusCode2 = response2.status();
    console.log(statusCode2);




}) 
