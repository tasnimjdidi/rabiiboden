import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  isLoading = false;
  apiResponse: any = null;
  apiError = '';

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
  }

  testProtectedApi(): void {
    this.isLoading = true;
    this.apiResponse = null;
    this.apiError = '';

    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.isLoading = false;
        this.apiResponse = users;
      },
      error: (error) => {
        this.isLoading = false;
        this.apiError = 'API call failed: ' + (error.error?.message || error.message);
      }
    });
  }
}