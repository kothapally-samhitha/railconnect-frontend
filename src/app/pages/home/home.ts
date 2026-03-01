import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Navbar } from '../../layout/navbar/navbar';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  
imports: [ RouterModule, Navbar, CommonModule],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

constructor(private router: Router) {}

logout() {
  localStorage.removeItem('user');
  this.router.navigate(['/']);
}

role: string = '';

ngOnInit() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  this.role = user.role;
}
}