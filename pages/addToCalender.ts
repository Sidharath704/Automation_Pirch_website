exports.addToCalender =
    class addToCalender {
        page: any;
        addToCalender_button: string;
        curriculam_generator: string;
        inner_View_button: string;
        view: string;
        add_button: string;
        notify_checkbox: string;
        time: string;
        constructor(page: any) {
            this.page = page
            this.curriculam_generator = "//span[normalize-space()='Curriculum Generator']"
            this.inner_View_button = "//div[@class='inner-content p-3']//div[1]//div[1]//div[1]//img[1]"
            this.view = "//span[normalize-space()='View']"
            this.addToCalender_button = "//span[normalize-space()='Add to Calendar']"
            this.add_button = "//button[@aria-label='Add']"
            this.notify_checkbox = "//input[@id='Notify me 15 minutes before']"
            this.time = "//span[@id='start_time']//button[@aria-label='Choose Date']"
        }

        async addToCalender() {

            await this.page.locator(this.curriculam_generator).click();
            await this.page.locator(this.inner_View_button).click();
            await this.page.locator(this.view).click();
            await this.page.locator(this.addToCalender_button).click();

            


            await this.page.locator('#start_date').getByRole('button', { name: 'Choose Date' }).click();
            await this.page.getByLabel('08/27/').getByText('27').click();




            await this.page.locator('#start_time').getByRole('button', { name: 'Choose Date' }).click();
            await this.page.getByRole('button', { name: 'Next Hour' }).click();



        //    await this.page.locator(this.notify_checkbox).check();

            await this.page.locator(this.add_button).click();

           
            await this.page.pause();



        }


    }