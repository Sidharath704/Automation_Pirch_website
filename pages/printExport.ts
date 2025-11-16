exports.printExport =
    class printExport {
        page: any;
        print_Export_button: string;
        curriculam_generator: string;
        inner_View_button: string;
        view: string;
        printable: string;
        constructor(page: any) {
            this.page = page;
            this.curriculam_generator = "//span[normalize-space()='Curriculum Generator']"
            this.inner_View_button = "//div[@class='inner-content p-3']//div[1]//div[1]//div[1]//img[1]"
            this.view = "//span[normalize-space()='View']"
            this.print_Export_button = "//span[normalize-space()='Print/ Export']"
            this.printable="(//div[normalize-space()='Printable'])[1]"
        }

        async gotoPrintExport() {
            await this.page.locator(this.curriculam_generator).click();
            await this.page.locator(this.inner_View_button).click();
            await this.page.locator(this.view).click();
           await this.page.getByRole('button', { name: 'Printable' }).click()
           await this.page.getByRole('button', { name: 'Print/ Export' }).click();
             await this.page.getByRole('button', { name: 'Generate PDF & Download' }).click();
            await this.page.pause();
         

   
             

            
  
            
        }
    }