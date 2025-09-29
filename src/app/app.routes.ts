import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Register } from './register/register';
import { StudentList } from './student-list/student-list';
import { ThankYou } from './thank-you/thank-you';

export const routes: Routes = [
    {path:"", component:Home},
    {path:"register",component:Register},
    {path:"student-list", component:StudentList},
    {path: "thank-you", component:ThankYou}
];
