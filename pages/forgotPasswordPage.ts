
exports.forgotPasswordPage =
  class forgotPasswordPage {
    page: any;
    forgot_Password: string;
      email_Id: string;
      send_Otp: string;
      sign_In: string;
      continue_button_otp: string;

 




    constructor(page: any) {
      this.page = page;
      this.sign_In = "//span[normalize-space()='Sign In']"
      this.forgot_Password = "//a[normalize-space()='Forgot Password?']"
      this.email_Id ="//input[@id='email']"
      this.send_Otp="//span[normalize-space()='Send OTP']"
      this.continue_button_otp="//button[@aria-label='Continue']"

    



    }


    async gotoForgot() {

       
      await this.page.locator(this.sign_In).click();
       await this.page.locator(this.forgot_Password).click();
       await this.page.locator(this.email_Id).fill("test@yopmail.com");
       await this.page.locator(this.send_Otp).click();
       await this.page.pause();
       await this.page.locator(this.continue_button_otp).click();



      


     










    }
      sign_In_Button(sign_In_Button: any) {
          throw new Error("Method not implemented.");
      }


  }

