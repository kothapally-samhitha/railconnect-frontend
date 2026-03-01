import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, Navbar],   // ✅ VERY IMPORTANT
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService,
              private router: Router) {}

  login() {
    const user = {
      username: this.username,
      password: this.password
    };

    this.authService.login(user).subscribe({
      next: (response) => {
        localStorage.setItem('user', JSON.stringify({
    id: response.id,
    username: response.username,
    role: response.role
  }));
        this.router.navigate(['/home']);
      },
      error: () => {
        this.errorMessage = 'Invalid username or password';
      }
    });
    
  }
}