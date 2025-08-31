import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile-config',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './profile-config.html',
  styleUrl: './profile-config.css'
})
export class ProfileConfig implements OnInit {
  user$!: Observable<User>;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.user$ = this.authService.getCurrentUser();
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
