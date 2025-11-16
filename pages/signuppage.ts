import { expect } from "@playwright/test";

exports.signuppage =
    class signuppage {
        page: any;
        signUpButton: string;
        sign_In: string;
        fullName: string;
        email: string;
        password: string;
        confirm_Password: string;
        continue_button: string;
        contionue_button_otp: string;


        constructor(page: any) {
            this.page = page;
            this.sign_In = "//span[normalize-space()='Sign In']"
            this.signUpButton = "//a[normalize-space()='Register']"
            this.fullName = "//input[@id='fullName']"
            this.email = "//input[@id='email']"
            this.password = "//input[@placeholder='Enter Password']"
            this.confirm_Password = "//input[@placeholder='Enter Confirm Password']"
            this.continue_button = "//span[normalize-space()='Continue']"
            this.contionue_button_otp = "//button[@aria-label='Continue']"


        }


        async signUpIntoApplication() {
            await this.page.locator(this.sign_In).click();
            await this.page.locator(this.signUpButton).click();
            await this.page.locator(this.fullName).fill("sid")
            await this.page.locator(this.email).fill("newarmy@yopmail.com")
            await this.page.locator(this.password).fill("Pitu@1234")
            await this.page.locator(this.confirm_Password).fill("Pitu@1234")
            await this.page.locator(this.continue_button).click();
          
           await this.page.pause();

            await this.page.locator(this.contionue_button_otp).click();




         //  






        }


    }
