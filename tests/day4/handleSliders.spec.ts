import {test, expect} from '@playwright/test';

test('Handling Sliders', async ({page})=>{
    await page.goto('https://www.tutorialspoint.com/selenium/practice/slider.php');
 
    })

test('Handling Sliders with mouse', async ({page})=>{
    await page.goto('https://jqueryui.com/resources/demos/slider/default.html');
    const slider = await page.locator('#slider');
    const box = await slider.boundingBox();
    console.log('silder box: '+box?.x+' width: '+box?.width+'  height: '+box?.height);
   
    // move 50% of slider of total width
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(2000);
    await slider.press('ArrowRight');


})