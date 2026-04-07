import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

  users: User[] = [];
  newUser: User = { name: '', email: '' };
  selectedUser: User | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Load all users from backend
   */
  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';
    this.userService.getAllUsers().subscribe(
      (data: User[]) => {
        this.users = data;
        this.loading = false;
        console.log('Users loaded:', this.users);
      },
      (error: any) => {
        this.errorMessage = 'Failed to load users: ' + error.message;
        this.loading = false;
        console.error('Error loading users:', error);
      }
    );
  }

  /**
   * Create a new user
   */
  addUser(): void {
    // Validate input
    if (!this.newUser.name || !this.newUser.email) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.selectedUser) {
      // update flow
      this.userService.updateUser(this.selectedUser.id!, this.newUser).subscribe(
        (user: User) => {
          // replace in list
          const idx = this.users.findIndex(u => u.id === user.id);
          if (idx >= 0) {
            this.users[idx] = user;
          }
          this.clearForm();
          this.successMessage = 'User updated successfully!';
          this.loading = false;
          console.log('User updated:', user);
          setTimeout(() => this.successMessage = '', 3000);
        },
        (error: any) => {
          this.errorMessage = 'Failed to update user: ' + error.message;
          this.loading = false;
          console.error('Error updating user:', error);
        }
      );
    } else {
      this.userService.createUser(this.newUser).subscribe(
        (user: User) => {
          this.users.push(user);
          this.clearForm();
          this.successMessage = 'User created successfully!';
          this.loading = false;
          console.log('User created:', user);
          setTimeout(() => this.successMessage = '', 3000);
        },
        (error: any) => {
          this.errorMessage = 'Failed to create user: ' + error.message;
          this.loading = false;
          console.error('Error creating user:', error);
        }
      );
    }
  }

  /**
   * Delete a user
   */
  deleteUser(id: number | undefined): void {
    if (!id) {
      this.errorMessage = 'Invalid user ID';
      return;
    }

    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.userService.deleteUser(id).subscribe(
      () => {
        this.users = this.users.filter(u => u.id !== id);
        if (this.selectedUser && this.selectedUser.id === id) {
          this.clearForm();
        }
        this.successMessage = 'User deleted successfully!';
        console.log('User deleted with id:', id);
        // Clear success message after 3 seconds
        setTimeout(() => this.successMessage = '', 3000);
      },
      (error: any) => {
        this.errorMessage = 'Failed to delete user: ' + error.message;
        console.error('Error deleting user:', error);
      }
    );
  }

  /**
   * Populate form for editing an existing user
   */
  editUser(user: User): void {
    this.selectedUser = { ...user };
    this.newUser = { name: user.name, email: user.email };
    this.errorMessage = '';
    this.successMessage = '';
  }

  /**
   * Reset the form state
   */
  clearForm(): void {
    this.newUser = { name: '', email: '' };
    this.selectedUser = null;
    this.errorMessage = '';
  }

}
