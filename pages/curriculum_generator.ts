import { expect } from "@playwright/test";

exports.curriculum_generator =
    class curriculum_generator {

        page: any;
        curriculam_generator: string;
        sibling_button: string;
        sibling_age: string;
        inner_view: string;


        constructor(page: any) {
            this.page = page;
            this.curriculam_generator = "//span[normalize-space()='Curriculum Generator']"
            this.inner_view="//div[@class='inner-content p-3']//div[1]//div[1]//div[1]//img[1]"
            this.sibling_button = "//div[@id='sibling_age']//div[@aria-label='Select']//*[name()='svg']"
            this.sibling_age = "//div[@class='flex']//input[@role='switch']"
        
        }

        async gotocurriculum_generator() {

            //curriculum generator

         
           await this.page.locator(this.curriculam_generator).click();
       

            // await this.page.getByRole('link', { name: 'Curriculum Generator' }).click();
            await this.page.locator(this.inner_view).click();
           // await this.page.locator('div:nth-child(12) > .card > .flex.justify-content-end > .cursor-pointer').click();

          
            await this.page.getByRole('link', { name: 'View' }).click();
            await this.page.getByRole('button', { name: 'Regenerate' }).click();
            
   

            await this.page.getByRole('switch', { name: 'Include weekly vocabulary list' }).check();
            await this.page.getByRole('switch', { name: 'Include project presentation' }).check();
            await this.page.getByRole('switch', { name: 'Include final quiz' }).check();
            await this.page.getByRole('switch', { name: 'Include review game' }).check();
            await this.page.getByRole('switch', { name: 'Include supply checklist' }).check();
        

            await this.page.getByRole('switch', { name: 'Include printable lesson plan' }).check();
            await this.page.getByRole('switch', { name: 'Include weekly rhythm planner' }).check();
          //  await this.page.locator('.input-layout > .flex > .custom-switch > .p-inputswitch-input').check();
                 await this.page.locator(this.sibling_age).click();
           
            await this.page.locator('.input-layout > .flex > .custom-switch > .p-inputswitch-input').check();
            await this.page.locator('#sibling_age').getByRole('button', { name: 'Select' }).click();
            await this.page.getByLabel('-14 years').getByText('-14 years').click();

           
          
            await this.page.getByRole('button', { name: 'Update & Regenerate' }).click();


             await this.page.pause();


 










        }

    }