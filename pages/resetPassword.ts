
exports.resetPassword =
  class resetPassword {
    page: any;
      new_Password: string;
      confirm_Password: string;
      continue_button: string;

   





    constructor(page: any) {
      this.page = page;
      this.new_Password = "//input[@placeholder='Enter Password']"
      this.confirm_Password = "//input[@placeholder='Enter Confirm Password']"
      this.continue_button= "//span[normalize-space()='Continue']"

     



    }


    async gotoResetPage() {
        await this.page.locator(this.new_Password).fill("Test@1234")
        await this.page.locator(this.confirm_Password).fill("Test@1234")
        await this.page.locator(this.continue_button).click();


  


    }
}