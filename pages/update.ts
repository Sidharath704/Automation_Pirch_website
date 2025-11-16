
exports.update =
    class update {
        page: any;
        update_button: string;
        curriculam_generator: string;
        inner_View_button: string;
        view: string;
        child_dropdown: string;
        update_Lesson: string;

        constructor(page: any) {
            this.page = page;
            this.curriculam_generator = "//span[normalize-space()='Curriculum Generator']"
            this.inner_View_button = "//div[@class='inner-content p-3']//div[1]//div[1]//div[1]//img[1]"
            this.view = "//span[normalize-space()='View']"
            this.update_button = "//span[normalize-space()='Update']"
            this.child_dropdown = "//div[@id='child']//div[@class='p-multiselect-trigger']//*[name()='svg']"
            this.update_Lesson = "//span[normalize-space()='Update Lesson']"
        }

        async gotupdatePage() {
            await this.page.locator(this.curriculam_generator).click();
            await this.page.locator(this.inner_View_button).click();
            await this.page.locator(this.view).click();
            await this.page.locator(this.update_button).click();


            await this.page.getByRole('button', { name: 'Select' }).click();
            await this.page.getByRole('option', { name: 'Vocabulary' }).waitFor({ state: 'visible' });
            await this.page.getByRole('option', { name: 'Vocabulary' }).click();




            await this.page.locator('#tags').getByRole('img').click();
            await this.page.getByRole('option', { name: 'Morning Block' }).getByRole('checkbox').click()
             await this.page.locator(this.update_Lesson).click();

            await this.page.pause();





        }

    }