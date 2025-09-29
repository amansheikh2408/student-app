import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']  // <-- fixed here
})
export class Home {
  constructor(private router: Router){}
  gotoregister(){
    this.router.navigate(['/register']);
     this.router.navigate(['/student-list'])
  }

}

