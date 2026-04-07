import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { UserListComponent } from './user-list.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

class MockUserService {
  users: User[] = [];
  getAllUsers() { return of(this.users); }
  createUser(user: User) { return of({ ...user, id: Math.floor(Math.random() * 1000) }); }
  updateUser(id: number, user: User) { return of({ ...user, id }); }
  deleteUser(id: number) { return of(undefined); }
}

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: MockUserService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      imports: [HttpClientTestingModule],
      providers: [{ provide: UserService, useClass: MockUserService }]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as unknown as MockUserService;
    fixture.detectChanges();
  });

  it('should load users on init', () => {
    userService.users = [{ id: 1, name: 'Test', email: 'test@example.com' }];
    component.loadUsers();
    expect(component.users.length).toBe(1);
  });

  it('should add new user', () => {
    component.newUser = { name: 'New', email: 'new@example.com' };
    component.addUser();
    expect(component.users.length).toBe(1);
    expect(component.successMessage).toContain('created');
  });

  it('should not add when fields missing', () => {
    component.newUser = { name: '', email: '' };
    component.addUser();
    expect(component.errorMessage).toBe('Please fill in all fields');
  });

});
