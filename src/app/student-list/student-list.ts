import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule],
 
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  showEmail= signal(true)


  students = signal([
    {
      name:'Aman',email:'xyz@gmail.com',age:21,course:'Angular'
    },
    {
      name:'Aanand',email:'abc@gmail.com',age:26,course:'React'
    },
    {
      name:'Kailash',email:'efg@gmail.com',age:27,course:'Angular'
    },
    {
      name:'Raju',email:'Ijk@gmail.com',age:20,course:'Angular'
    },
    {
      name:'Doreamon',email:'stu@gmail.com',age:19,course:'Angular'
    },
    {
      name:'Nobita',email:'gitgbz@gmail.com',age:29,course:'Node.js'
    },
    {
      name:'Pokemon',email:'dhrgz@gmail.com',age:11,course:'React'
    },
  ]);


  toggleEmail(){
    this.showEmail.update(prev => !prev)
  }
}
