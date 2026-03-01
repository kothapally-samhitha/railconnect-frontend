import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit {

  role: string = '';
  username: string = '';

  constructor(private router: Router) {}

    ngOnInit() {
  const storedUser = localStorage.getItem('user');

  if (storedUser) {
    const user = JSON.parse(storedUser);
    this.role = user.role;
    this.username = user.username;
  } else {
    this.role = '';
    this.username = '';
  }
}


  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }
}