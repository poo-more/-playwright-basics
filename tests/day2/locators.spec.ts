import {test,expect} from '@playwright/test';

test('Locators Practice', async ({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
    //getByRole-> 
    const heading = page.getByRole('heading',{name:'Welcome to the Dashboard'});
    await expect(heading).toBeVisible();

   await page.getByRole('checkbox',{name:'Subscribe to newsletter'}).check();


   await page.getByRole('button',{name:'Sign In'}).click();

   // Verify the toast message
   const toast = page.locator('#notification');
   await expect(toast).toBeVisible();                    // toast appeared
   await expect(toast).toHaveClass(/show/);              // toast is in its "shown" state
   await expect(toast).toContainText('&#10003; Sign In clicked'); // correct message (partial match)

   // This app hides the toast by removing the "show" class (element stays in the DOM),
   // so check the class instead of toBeHidden()
   await expect(toast).not.toHaveClass(/show/, { timeout: 10000 }); // toast auto-dismissed

   await page.getByRole('button',{name:'Create Account'}).click();

   // Verify the toast message
  // const toast = page.locator('#notification');
   await expect(toast).toBeVisible();                    // toast appeared
   await expect(toast).toHaveClass(/show/);              // toast is in its "shown" state
   await expect(toast).toContainText('&#10003; Create Account clicked'); // correct message (partial match)

   // This app hides the toast by removing the "show" class (element stays in the DOM),
   // so check the class instead of toBeHidden()
   await expect(toast).not.toHaveClass(/show/, { timeout: 10000 }); // toast auto-dismissed

   await page.getByRole('button',{name:'Delete'}).click();

   // Verify the toast message
  // const toast = page.locator('#notification');
   await expect(toast).toBeVisible();                    // toast appeared
   await expect(toast).toHaveClass(/show/);              // toast is in its "shown" state
   await expect(toast).toContainText('&#10003; Delete clicked'); // correct message (partial match)

   // This app hides the toast by removing the "show" class (element stays in the DOM),
   // so check the class instead of toBeHidden()
   await expect(toast).not.toHaveClass(/show/, { timeout: 10000 }); // toast auto-dismissed

   await page.getByRole('button',{name:'Save Changes'}).click();

   // Verify the toast message
  // const toast = page.locator('#notification');
   await expect(toast).toBeVisible();                    // toast appeared
   await expect(toast).toHaveClass(/show/);              // toast is in its "shown" state
   await expect(toast).toContainText('&#10003; Save Changes clicked'); // correct message (partial match)

   // This app hides the toast by removing the "show" class (element stays in the DOM),
   // so check the class instead of toBeHidden()
   await expect(toast).not.toHaveClass(/show/, { timeout: 10000 }); // toast auto-dismissed
   
}
)

//GetByText()
test('GetByText Practice', async ({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
    const heading = page.getByText('Welcome, John! 👋');
    await expect(heading).toBeVisible();


})


//GetByLabel()
test('GetByLabel Practice', async ({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
    await page.getByLabel('First Name').fill('John');
    await page.getByLabel('Last Name').fill('Doe');
    await page.getByLabel('Email Address').fill('john@g,ail.com');
    await page.getByLabel('Phone Number').fill('1234567890');
    // exact:true -> match label "Password" only, not "Confirm Password"
    await page.getByLabel('Password', { exact: true }).fill('123456');
    await page.getByLabel('Confirm Password').fill('123456');
    // <select> dropdowns have the role "combobox" (there is no "select" role)
    await page.getByRole('combobox', { name: 'Country' }).selectOption('United States');
    await page.getByRole('combobox', { name: 'Role' }).selectOption('QA Engineer');

    await page.getByRole('button',{name:'Submit Registration'}).click();
})

//getByPlaceholder()
test('GetByPlaceholder Practice', async ({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
    await page.getByPlaceholder('Search tests...').fill('John');
    await page.getByPlaceholder('Enter your username').fill('Doe');
    await page.getByPlaceholder('name@company.com').fill('john@g,ail.com');
})

//getByTitle()
test('GetByTitle Practice', async ({page}) => {
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');  
    await page.getByTitle('Playwright Locator Practice Lab').isVisible();



})

//getByAltText()
test('GetByAltText Practice', async ({page}) => {
    await page.goto('https://www.way2automation.com/MediShopWebApp/login.html');
    await page.getByPlaceholder('you@clinic.com').first().fill('trainer@way2automation.com');
    await page.getByPlaceholder('Enter your password').fill('way2automation');
    await page.getByRole('checkbox',{name:'remember'}).click();
    await page.getByRole('button',{name:'Sign in'}).click();

    //getByTestId() -> click on the product and add to cart
    await page.getByAltText('Aspirin 75mg').click();
    await page.getByTestId('product_detail_add_to_cart_button').click();
    page.goBack();

    await page.getByAltText('Salbutamol Inhaler 100mcg').click();
    await page.getByTestId('product_detail_add_to_cart_button').click();
    await page.waitForTimeout(3000);
})
