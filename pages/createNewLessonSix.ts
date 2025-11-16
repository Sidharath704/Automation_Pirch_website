import { expect } from "@playwright/test";

exports.createNewLessonSix =
    class createNewLessonSix {

        page: any;
        create_New_Lesson: string;
        theme: string;
        gradelevel: string;
        dropdown_Item: string;
        reading_level: string;
        child_age: string;
        child_year: string;
        reading_level_dropdown: string;
        grade_level_dropdown: string;
        daily_time_commitment: string;
        one_hour_day: string;
        duration_days: string;
        parent_energy_level: string;
        learning_style: string;
        style_Vibe: string;
        scientific_Exploratory: string;
        subject_focus: string;
        resource_preference: string;
        add_personal_Notes: string;
        weekly: string;
        project_presentation: string;
        final_quiz: string;
        review_game: string;
        generate_button: string;
        curriculam_generator: string;
        literature_rich: string;
        supply_checklist: string;
        printable_lesson: string;
        rhyme_planner: string;
        sibling_age: string;
        learning_style_selectall: string;
        subject_focus_selectall: string;
        resource_pref_selectall: string;
        mixed_Up: string;
        sibling_button: string;
        year_dropdown: string;

        constructor(page: any) {
            this.page = page;
            this.create_New_Lesson = "//span[normalize-space()='Create New Lesson']"
            this.theme = "//input[@id='theme']"
            this.gradelevel = "//div[@id='grade_level']//div[@aria-label='Select']//*[name()='svg']//*[name()='path' and contains(@d,'M7.01744 1')]"
            this.dropdown_Item = "#dropdownItem_12"
            this.reading_level = "#lexile_reading_level"
            this.child_age = "#child_age"
            this.child_year = "//span[normalize-space()='15-18 years']"
            this.reading_level_dropdown = "//div[@id='reading_level']//div[@aria-label='Select']//*[name()='svg']"
            this.grade_level_dropdown = "(//span[normalize-space()='Use Lexile Range'])[1]"
            this.daily_time_commitment = "//div[@id='daily_time']//div[@aria-label='Select']//*[name()='svg']"
            this.one_hour_day = "//span[normalize-space()='2 hours/day']"
            this.duration_days = "#energy"
            this.parent_energy_level = "#energy"
            this.learning_style = "//div[@id='learning_style']//div[@class='p-multiselect-trigger']//*[name()='svg']"
            this.style_Vibe = "//div[@id='style_vibe']//div[@aria-label='Select']//*[name()='svg']"
            this.scientific_Exploratory = "//span[normalize-space()='Scientific & Exploratory']"
            this.subject_focus = "//div[@id='subject_focus']//div[@class='p-multiselect-trigger']//*[name()='svg']//*[name()='path' and contains(@d,'M7.01744 1')]"
            this.resource_preference = "//div[@id='resource_pref']//div[@class='p-multiselect-trigger']//*[name()='svg']"
            this.add_personal_Notes = "//textarea[@id='personal_notes']"
            this.weekly = "//input[@id='weekly_vocab']"
            this.project_presentation = "//input[@id='project_presentation']"
            this.final_quiz = "//input[@id='final_quiz']"
            this.review_game = "//input[@id='review_game']"
            this.generate_button = "//span[normalize-space()='Generate']"
            this.curriculam_generator = "//span[normalize-space()='Curriculum Generator']"
            this.literature_rich = "//span[normalize-space()='Eclectic / Surprise Me']"
            this.supply_checklist = "//input[@id='supply_checklist']"
            this.printable_lesson = "//input[@id='printable_lesson']"
            this.rhyme_planner = "//input[@id='weekly_rhythm']"
            this.sibling_age = "//div[@class='flex']//input[@role='switch']"
            this.learning_style_selectall = "#learning_style_selectall"
            this.subject_focus = "#subject_focus"
            this.subject_focus_selectall = "#subject_focus_selectall"
            this.resource_pref_selectall = "#resource_pref_selectall"
            this.mixed_Up = "//li[@class='p-multiselect-item p-focus']//input[@type='checkbox']"
            this.sibling_button = "//div[@id='sibling_age']//div[@aria-label='Select']//*[name()='svg']"
            this.year_dropdown = "//span[normalize-space()='15-18 years']"

        }

        async gotoCreateNewLessonSix() {

            //create new lesson

            await this.page.locator(this.create_New_Lesson).click();
            await this.page.locator(this.theme).fill("Movie")
            await this.page.locator(this.gradelevel).click();
            await this.page.locator(this.dropdown_Item).click();

            await this.page.locator(this.reading_level).fill("5")
            await this.page.locator(this.child_age).click();
            await this.page.locator(this.child_year).click();

            await this.page.locator(this.reading_level_dropdown).click();
            await this.page.locator(this.grade_level_dropdown).click();

            await this.page.locator(this.daily_time_commitment).click();
            await this.page.locator(this.one_hour_day).click();


            await this.page.locator('div').filter({ hasText: /^1 Day1 Day5 Day$/ }).locator(this.duration_days).click();
            await this.page.locator('div').filter({ hasText: /^Survival Mode \(Minimal Prep\)15$/ }).locator(this.parent_energy_level).click();

            await this.page.locator(this.learning_style).click();

            await this.page.getByRole('option', { name: 'Visual (Sees it to get it)' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Auditory (Hears it to learn' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Kinesthetic (Moves to learn)' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Reading/Writing (Loves books' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Creative/Expressive (Thinks' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Nature-Based (Learns through' }).getByRole('checkbox').click();
            await this.page.getByRole('option', { name: 'Mixed / I’m Not Sure' }).getByRole('checkbox').click();



            await this.page.locator(this.style_Vibe).click();

            await this.page.locator(this.literature_rich).click();


            await this.page.locator(this.subject_focus).getByRole('img').click();
            await this.page.locator(this.subject_focus_selectall).getByRole('checkbox').click();


            await this.page.locator(this.resource_preference).click();
            await this.page.locator(this.resource_pref_selectall).getByRole('checkbox').click();



            //  await this.page.pause();
            await this.page.locator(this.add_personal_Notes).fill("this is adventurous project let keep fun !!");
            await this.page.locator(this.weekly).click();
            await this.page.locator(this.project_presentation).click();
            await this.page.locator(this.final_quiz).click();
            await this.page.locator(this.review_game).click();
            await this.page.locator(this.supply_checklist).click();
            await this.page.locator(this.printable_lesson).click();
            await this.page.locator(this.rhyme_planner).click();
            await this.page.locator(this.sibling_age).click();

            await this.page.locator(this.sibling_button).click();
            await this.page.getByLabel('-18 years').getByText('-18 years').click();
         
            await this.page.locator(this.generate_button).click();
            await expect(this.page.getByText('Lesson Plan')).toBeVisible();

            await this.page.pause();










        }

    }