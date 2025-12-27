
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  userId: string = '';
  password: string = '';
  errorMessage: string | null = null;

  constructor(private router: Router) {}

  onLogin() {
    
    let validUsers = JSON.parse(localStorage.getItem('validUsers') || '{}');
    validUsers['user1'] = 'user1@123';
    validUsers['user2'] = 'user2@123';
    
    if (!this.userId || !this.password) {
      this.errorMessage = 'Fields cannot be empty.';
    } else if (!(this.userId in validUsers)) {
      this.errorMessage = 'Invalid User ID.';
    } else if (validUsers[this.userId] !== this.password) {
      this.errorMessage = 'User ID or password is wrong.';
    } else {
      
      localStorage.setItem('loggedInUser', this.userId);
      
      this.router.navigate(['/cust-home']);
    }
  }
}
