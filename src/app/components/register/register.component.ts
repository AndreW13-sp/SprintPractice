import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  firstName: string = '';
  lastName: string = '';
  dob: string = '';
  email: string = '';
  address: string = '';
  contact: string = '';
  errorMessage: string = '';
  
  constructor(private router: Router) {}

  onRegister(): void {
    if (this.validateForm()) {
      const newUser = {
        firstName: this.firstName,
        lastName: this.lastName,
        dob: this.dob,
        email: this.email,
        address: this.address,
        contact: this.contact,
      };

      const users = JSON.parse(localStorage.getItem('validUsers') || '{}');
      const userId = this.generateUserId();
      const password = this.generatePassword();

      
      users[userId] = password;
      localStorage.setItem('validUsers', JSON.stringify(users));

      
      this.displayModal(userId, password);
    }
  }

  
  validateForm(): boolean {
    if (!this.firstName || !this.lastName || !this.dob || !this.email || !this.address || !this.contact) {
      this.errorMessage = 'All fields are required.';
      return false;
    }
    if (!/^\d{10}$/.test(this.contact)) {
      this.errorMessage = 'Please enter a valid 10-digit contact number.';
      return false;
    }
    this.errorMessage = '';
    return true;
  }

  
  generateUserId(): string {
    return `${this.firstName.toLowerCase()}${this.lastName.toLowerCase()}${Math.floor(Math.random() * 10000)}`;
  }

  
  generatePassword(): string {
    return `${this.firstName.toLowerCase()}@123`;
  }

  
  displayModal(userId: string, password: string): void {
    const modal = document.getElementById('acknowledgment-modal');
    const modalUserId = document.getElementById('modal-passenger-id');
    const modalPassword = document.getElementById('modal-password');

    if (modal && modalUserId && modalPassword) {
      modalUserId.textContent = userId;
      modalPassword.textContent = password;
      modal.style.display = 'block';
    }
  }

  closeModal(): void {
    const modal = document.getElementById('acknowledgment-modal');
    if (modal) {
      modal.style.display = 'none';
      this.router.navigate(['/login']);
    }
  }
}
