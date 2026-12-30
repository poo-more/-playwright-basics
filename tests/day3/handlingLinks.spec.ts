import { test, expect } from '@playwright/test';

test('Handling Links', async ({page})=>{
    await page.goto('https://www.way2automation.com/MediShopWebApp/login.html');
    await page.getByTestId('forgot_password_button').click();
    await page.getByRole('heading',{name:'Reset your password'}).isVisible();
    await page.getByRole('button',{name:'Cancel'}).click();

    await page.waitForTimeout(2000);
    // handle link
    await page.getByRole('link',{name:'Register your clinic'}).click();
    await page.getByRole('heading',{name:'Register your clinic'}).isVisible();  
    await page.getByPlaceholder('Dr. Rahul Arora').fill('My Clinic');
    await page.getByTestId('email_id').fill('test@gmail.com');
    await page.getByTestId('signup_mobile_input').fill('1234567890');
    //handle drodpwon
    await page.getByTestId('signup_clinic_select').selectOption('General practice');

    await page.getByTestId('signup_password_input').fill('12345678');
    await page.getByTestId('signup_confirm_password_input').fill('12345678');     
    await page.getByTestId('signup_terms_checkbox').click();
    await page.getByRole('button',{name:'Create account'}).click();


})

test('Get total link on Login apge', async ({page})=>{
    await page.goto('https://www.way2automation.com/MediShopWebApp/login.html');
   
    // count returns number of elements
    const link = await page.locator('a').count();
    console.log('Total link on Login page is: '+link);

    //all returns array of elements
    const button = await page.locator('button').all();
    console.log('Total button on Login page is: '+button.length);

    const checkbox = await page.locator('input[type="checkbox"]').all();
    console.log('Total checkbox on Login page is: '+checkbox.length);

    await page.waitForTimeout(2000);

})

test('Get total link on wikipedia', async ({page})=>{
    await page.goto('https://www.wikipedia.org/');
    const link = await page.locator('a').count();
    console.log('Total link on wikipedia page is: '+link);
})

test('Get total link on wikipedia with href and texts', async ({page})=>{
    await page.goto('https://www.wikipedia.org/');
    const link = await page.locator('a').all();
    console.log('Total link on wikipedia page is: '+link.length);

    //print href and text of each link
    for(let i=0; i<link.length; i++){
        const href = await link[i].getAttribute('href');
        const text = await link[i].innerText();
        console.log('Link '+(i+1)+' href: '+href+' text: '+text);
    }
})