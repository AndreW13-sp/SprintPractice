import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css'],
})
export class AdminLoginComponent {
  userId: string = '';
  password: string = '';
  errorMessage: string | null = null;

  validUsers: { [key: string]: string } = {
    '10001': 'Admin@123', // Example admin credentials
  };

  constructor(private router: Router) {}

  onSubmit() {
    if (!this.userId || !this.password) {
      this.errorMessage = 'Admin ID and Password are required.';
    } else if (!(this.userId in this.validUsers)) {
      this.errorMessage = 'Invalid Admin ID.';
    } else if (this.validUsers[this.userId] !== this.password) {
      this.errorMessage = 'Admin ID or password is wrong.';
    } else {
      localStorage.setItem('username', this.userId);
      this.router.navigate(['/admin-home']); 
    }
  }
}
