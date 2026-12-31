import {test, expect} from '@playwright/test';

test('Handling Dropdown', async ({page})=>{
    await page.goto('https://www.way2automation.com/MediShopWebApp/login.html');
   
    await page.getByTestId('email_id').fill('trainer@way2automation.com');
    await page.getByTestId('password_id').fill('way2automation');
    await page.getByRole('button',{name:'Sign in'}).click();

    await page.waitForTimeout(2000);

    await page.getByRole('link',{name:'Browse medicines'}).click();
    await page.getByRole('heading',{name:'Browse Medicines'}).isVisible();
    await page.waitForTimeout(2000);

    await page.getByTestId('filter_rx_checkbox').isChecked();
    const isChecked = await page.getByTestId('filter_rx_checkbox').isChecked();
    console.log('Is checkbox checked: '+isChecked);
    if(!isChecked){
        await page.getByTestId('filter_rx_checkbox').check();
    }
    
    await page.waitForTimeout(2000);

})