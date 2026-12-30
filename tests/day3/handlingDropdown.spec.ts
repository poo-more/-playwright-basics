import {test, expect} from '@playwright/test';

test('Handling Dropdown', async ({page})=>{
    await page.goto('https://www.wikipedia.org/');
    await page.getByRole('combobox').selectOption('hi');

    await page.selectOption('select', {label:'বাংলা'});
    await page.waitForTimeout(2000);
})