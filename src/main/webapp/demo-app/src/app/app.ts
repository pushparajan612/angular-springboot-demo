import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
 templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('demo-app');
constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.authService.checkUserExist().subscribe({
      next: (hasUsers) => {
        if (hasUsers) {
          this.router.navigate(['/login']);
        } else {
          this.router.navigate(['/register']);
        }
      },
      error: (err) => {
        console.error('Error checking users', err);
        this.router.navigate(['/register']); // fallback
      }
    });
  }
}

