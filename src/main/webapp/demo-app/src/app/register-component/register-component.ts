import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth';
import { User } from '../model/user.model';

@Component({
  selector: 'app-register-component',
  standalone: true,
imports: [CommonModule, ReactiveFormsModule, FormsModule],  
  templateUrl: './register-component.html',
styleUrls: ['./register-component.css']
})
export class RegisterComponent {
registerForm: FormGroup;
 
  constructor(private fb: FormBuilder,private authService: AuthService) {
  
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // ✅ Called when user submits the form
  register() {
     const newUser: User = {
      username: this.registerForm.value.username,
      email: this.registerForm.value.email,
      password: this.registerForm.value.password
    };
    console.log('Registration successful:', this.registerForm.value.username);
    console.log('Registration successful:', this.registerForm.value.email);
    console.log('Registration successful:', this.registerForm.value.password);
   this.authService.register(newUser).subscribe({
      next: (res) => {
        console.log('Registration successful:', res);
        alert('User registered successfully!');
        // TODO: Optionally redirect to login page
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert('Error registering user!');
      }
    });
  }
}
