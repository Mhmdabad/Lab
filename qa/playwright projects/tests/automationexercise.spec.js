// @ts-check
import { test, expect } from '@playwright/test';

test.describe("automationexercise site",()=>{
   test('Register User',async ({page})=>{
    await page.goto("https://automationexercise.com/")
   await expect(page).toHaveTitle('Automation Exercise');  
   await page.getByRole('link', { name: 'Signup / Login' }).click();
   await expect(page.getByText("New User Signup!")).toBeVisible() 
   await page.locator('[data-qa="signup-name"]').fill("mohammed111test")
   await page.locator('[data-qa="signup-email"]').fill("mohammed111test@randommail1111.com")
   await page.locator('[data-qa="signup-button"]').click()
   await expect(page.getByText("ENTER ACCOUNT INFORMATION")).toBeVisible()
   await page.locator("#id_gender1").check()
   await page.locator('#password').fill("asd123")
   await page.locator("#days").selectOption("5")
   await page.locator('#months').selectOption({ label: 'May' });
   await page.locator('#years').selectOption('2003');
   await page.locator('#newsletter').check();
   await page.locator('#optin').check();
   await page.locator("#first_name").fill("mohammed")
   await page.locator("#last_name").fill("123")
   await page.locator("#address1").fill("haifa")
   await page.locator("#address2").fill("haifa 2")
   await page.locator("#country").selectOption("United States")
   await page.locator("#state").fill("new york")
   await page.locator("#city").fill("new york city")
   await page.locator("#zipcode").fill("12345")
   await page.locator("#mobile_number").fill("987654321")
   await page.locator('[data-qa="create-account"]').click()
   await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible()
   await page .getByRole('link',{name: 'Continue'}).click()
   await expect(page.getByText('Logged in as mohammed111test')).toBeVisible()
   await page .getByRole('link',{name: 'Delete Account'}).click()
   await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible()
   await page .getByRole('link',{name: 'Continue'}).click()


   
   })

   test('Login User with correct email and password',async({page})=>{
      await page.goto("https://automationexercise.com/")
      await expect(page).toHaveURL('https://automationexercise.com/');
      await page.getByRole("link",{name: ' Signup / Login'}).click()
      await expect(page.getByText("Login to your account")).toBeVisible()
      await page.locator('[data-qa="login-email"]').fill("mohammedTest12345@test.com")
      await page.locator('[data-qa="login-password"]').fill("passwordtest12345")
      await page.locator('[data-qa="login-button"]').click()
      await expect(page.getByText("Logged in as mohammedTest12345")).toBeVisible()
    await page .getByRole('link',{name: 'Delete Account'}).click()
     await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible()   })



     test('Login User with incorrect email and password',async ({page})=>{
      await page.goto("https://automationexercise.com/")
      await expect(page).toHaveURL('https://automationexercise.com/')
      await page.getByRole("link",{name: ' Signup / Login'}).click()
      await expect(page.getByText('Login to your account')).toBeVisible()
      await page.locator('[data-qa="login-email"]').fill("wrongusername123@wrong.com")
      await page.locator('[data-qa="login-password"]').fill("wrongpassword")
      await page.locator('[data-qa="login-button"]').click()
      await expect(page.getByText('Your email or password is incorrect!')).toBeVisible()

     })
     test('Logout User',async({page})=>{
      await page.goto('https://automationexercise.com/')
      await expect(page).toHaveURL('https://automationexercise.com/')
      await page.getByRole("link",{name: ' Signup / Login'}).click()
      await expect(page.getByText('Login to your account')).toBeVisible()
      await page.locator('[data-qa="login-email"]').fill("validemail@valid.com")
      await page.locator('[data-qa="login-password"]').fill("validpassword")
      await page.locator('[data-qa="login-button"]').click()
      await expect(page.getByText('Logged in as username')).toBeVisible()
      await page.getByRole('link',{name:'Logout'}).click()
      await expect(page).toHaveURL('https://automationexercise.com/login')
     })
     test('Register User with existing email',async({page})=>{
      await page.goto('https://automationexercise.com/')
      await expect(page).toHaveURL("https://automationexercise.com/")
      await page.getByRole("link",{name: ' Signup / Login'}).click()
      await expect(page.getByText('New User Signup!')).toBeVisible()
      await page.locator('[data-qa="signup-name"]').fill("existedname")
      await page.locator('[data-qa="signup-email"]').fill("validemail@valid.com")
      await page.locator('[data-qa="signup-button"]').click()
      await expect(page.getByText('Email Address already exist!')).toBeVisible()
     })
     test('Contact Us Form',async({page})=>{
      await page.goto('https://automationexercise.com/')
      await expect(page).toHaveURL("https://automationexercise.com/")
      await page.getByRole('link',{name:" Contact us"}).click()
      await expect(page.getByText("Get In Touch")).toBeVisible()
      await page.locator('[data-qa="name"]').fill("mohammed")
      await page.locator('[data-qa="email"]').fill("mhmd@gmail.com")
      await page.locator('[data-qa="subject"]').fill("test subject")
      await page.locator('[data-qa="message"]').fill("test message")
      await page.locator('[name="upload_file"]').setInputFiles("pathtofile.txt")
      await page.getByRole("button",{name:"submit"}).click()
      page.on('dialog', async dialog => {
         await dialog.accept();
          });
      await expect(page.getByText('Success! Your details have been submitted successfully.')).toBeVisible()
      await page.getByRole("link",{name:" Home"}).click()
      await expect(page).toHaveURL("https://automationexercise.com/")
     })
     test("Verify Test Cases Page",async({page})=>{
      await page.goto("https://automationexercise.com/")
      await expect(page).toHaveURL("https://automationexercise.com/")
      await page.getByRole("link",{name:" Test Cases"}).click()
      await expect(page).toHaveURL("https://automationexercise.com/test_cases")
     })
     test("Verify All Products and product detail page",async({page})=>{
      await page.goto("https://automationexercise.com/")
      await expect(page).toHaveURL("https://automationexercise.com/")
      await page.getByRole("link",{name:" Products"}).click()
      await expect(page).toHaveURL("https://automationexercise.com/products")
      await page.getByRole("link",{name:"View Product"}).first().click()
      await expect(page.getByText("Blue Top")).toBeVisible()
      await expect(page.getByText("Category: Women > Tops")).toBeVisible()
     })
})