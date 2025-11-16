
exports.loginpage =
  class loginpage {
    page: any;

    sign_In_Button: string;
    emaiI_Id: string;
    password: string;
    remember: string;
    sign_In: string;
    update_regenerate: string;





    constructor(page: any) {
      this.page = page;

      this.sign_In_Button = "//span[normalize-space()='Sign In']"
      this.emaiI_Id = "//input[@id='email']"
      this.password = "//input[@placeholder='Password']"
      this.remember = "//input[@id='Remember Me']"
      this.sign_In = "//div[@class='bg-light-color w-28rem p-5 border-round-lg']//span[@class='p-button-label p-c'][normalize-space()='Sign In']"
      this.update_regenerate = "//span[normalize-space()='Update & Regenerate']"



    }


    async gotoLoginPage() {


      await this.page.locator(this.sign_In_Button).click();
      await this.page.locator(this.emaiI_Id).fill("test@yopmail.com")
      await this.page.locator(this.password).fill("Test@1234")
      await this.page.locator(this.remember).check();
      await this.page.locator(this.sign_In).click();


      // await this.page.getByRole('link', { name: 'Curriculum Generator' }).click();
      // await this.page.locator('div:nth-child(12) > .card > .flex.justify-content-end > .cursor-pointer').click();
      // await this.page.getByRole('link', { name: 'View' }).click();
      // await this.page.getByRole('button', { name: 'Regenerate' }).click();

      
   

      // await this.page.getByRole('switch', { name: 'Include weekly vocabulary list' }).check();
            // await this.page.getByRole('switch', { name: 'Include project presentation' }).check();
            // await this.page.getByRole('switch', { name: 'Include final quiz' }).check();
            // await this.page.getByRole('switch', { name: 'Include review game' }).check();
            // await this.page.getByRole('switch', { name: 'Include supply checklist' }).check();
        

            // await this.page.getByRole('switch', { name: 'Include printable lesson plan' }).check();
            // await this.page.getByRole('switch', { name: 'Include weekly rhythm planner' }).check();
            // await this.page.locator('.input-layout > .flex > .custom-switch > .p-inputswitch-input').check();
            // await this.page.getByRole('button', { name: 'Update & Regenerate' }).click();
            
            // await this.page.pause();


     










    }


  }

