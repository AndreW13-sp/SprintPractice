import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLoginComponent } from './components/admin-login/admin-login.component';
import { HomeComponent } from './components/home/home.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component'; // Import LandingPageComponent
import { RegisterComponent } from './components/register/register.component'; // Import RegisterComponent
import { LoginComponent } from './components/login/login.component'; // Import LoginComponent
import { CustHomeComponent } from './components/cust-home/cust-home.component'; // Import CustHomeComponent

const routes: Routes = [
  { path: '', component: LandingPageComponent }, // Redirect to Landing Page by default
  { path: 'register', component: RegisterComponent }, // Register route
  { path: 'login', component: LoginComponent }, // Login route
  { path: 'admin-login', component: AdminLoginComponent }, // Admin Login route
  { path: 'home', component: HomeComponent }, // Home route after login
  { path: 'cust-home', component: CustHomeComponent }, // CustHome route
  // Optionally, you can add a 404 page or a wildcard route
  { path: '**', redirectTo: '/' }, // Redirect to the landing page for invalid routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
