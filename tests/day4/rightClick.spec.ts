import {test, expect} from '@playwright/test';

test('Handling right clicks', async ({page})=>{ 

    await page.goto('https://deluxe-menu.com/popup-mode-sample.html');
    await page.locator('//p[2]/img').click({button:'right'});
    await page.waitForTimeout(2000);
})

test('Handling right clicks and mouseover', async ({page})=>{ 

    await page.goto('https://deluxe-menu.com/popup-mode-sample.html');
    await page.locator('//p[2]/img').click({button:'right'});
    await page.waitForTimeout(2000);

    //mouseover on menu item
    await page.getByText('Product Info').nth(2).hover();
    await page.waitForTimeout(2000);
    await page.getByText('Installation').nth(1).hover();

    await page.waitForTimeout(2000);
    await page.getByText('Description of Files').nth(1).click();   
})