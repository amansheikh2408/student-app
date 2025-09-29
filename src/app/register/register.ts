import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterModule,ReactiveFormsModule,CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm :FormGroup
 constructor(private router: Router,private fb:FormBuilder) {
this.registerForm = this.fb.group({
  name:["",[Validators.required,Validators.pattern('^[a-zA-Z]+$')]],
  email:["",[Validators.required, Validators.email]],
  age: ['', [Validators.required, Validators.min(19)]],
course: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
});
 }

  
  save(){
    if (this.registerForm.valid){
      console.log("form submitted",this.registerForm.value)
      this.router.navigate(['/thank-you']);
    } else{
      console.log("FORM IS INVALID");
      
      this.registerForm.markAllAsTouched()
    }
    
  }
}