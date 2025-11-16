
import { test } from '@playwright/test';



import { loginpage } from '../pages/loginpage'


 import {signuppage} from '../pages/signuppage'

 import {createNewLesson} from '../pages/createNewLesson'
 import {createNewLessonTwo} from '../pages/createNewLessonTwo'
 import {createNewLessonThree} from '../pages/createNewLessonThree'
 import { createNewLessonFour} from '../pages/createNewLessonFour'
 import {createNewLessonFive} from '../pages/createNewLessonFive'
 import {createNewLessonSix} from '../pages/createNewLessonSix'
import {curriculum_generator} from '../pages/curriculum_generator'
import {update} from '../pages/update'
import {addToCalender} from '../pages/addToCalender'
import {printExport} from '../pages/printExport'
import {forgotPasswordPage} from '../pages/forgotPasswordPage'



test.only('Run Main Class', async ({ page }) => {
  
    //qa url
   await page.goto('https://pirchweb.appdeft.in/', { waitUntil: 'domcontentloaded', timeout: 60000 });

 




    // //signup
    // const signup = new signuppage(page)
    // await signup.signUpIntoApplication()
    //await page.screenshot({path:'tests/screenshots/'+Date.now()+'signup.png',fullPage:true})

    
    //Login

    // const login = new loginpage(page)
    // await login.gotoLoginPage()
   // await page.screenshot({path:'tests/screenshots/'+Date.now()+'LoginPage.png',fullPage:true})

   // forgot password 
    const forgotPassword = new forgotPasswordPage(page)
    await forgotPassword.gotoForgot();

   //create new lesson
    //   const createnewLessonNew=new createNewLesson(page)
    //   await createnewLessonNew.gotoCreateNewLesson();

      //create new lesson 2
    //    const createNewLessonTwoObject=new createNewLessonTwo(page)
    //    await createNewLessonTwoObject.gotoCreateNewLessonTwo()


    //create new lesson 3

    //  const createNewLessonThreeobject=new createNewLessonThree(page)
    //  await createNewLessonThreeobject.gotoCreateNewLessonThree();


    //create new lesson 4
    // const  createNewLessonFourObj= new  createNewLessonFour(page)
    // await createNewLessonFourObj.gotoCreateNewLessonFour();

    //create new lesson 5
    //  const createNewLessonFiveObj= new createNewLessonFive(page)

    //  await createNewLessonFiveObj.gotoCreateNewLessonFive();

     //create new lesson 6
    //  const createNewLessonSixObject = new createNewLessonSix(page)
    //  await createNewLessonSixObject.gotoCreateNewLessonSix();


    //generate the curriculum generator
    const curriculum_generatorObj= new curriculum_generator(page)
   await  curriculum_generatorObj.gotocurriculum_generator();


     //update the document
    // const updateObj = new update(page)
    // await updateObj.gotupdatePage();

     //Add calender
    // const addToCalenderObj = new addToCalender(page)
    // await addToCalenderObj.addToCalender()

    //Print and download document
    // const printExportObj = new printExport(page)
    // await printExportObj.gotoPrintExport();
   
    
    
    











});