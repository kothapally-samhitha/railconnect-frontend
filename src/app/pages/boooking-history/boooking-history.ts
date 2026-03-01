import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-booking-history',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './boooking-history.html',
  styleUrls: ['./boooking-history.css']
})
export class BoookingHistory implements OnInit {

  bookings: any[] = [];

  constructor(private http: HttpClient) {}
ngOnInit() {

  const storedUser = localStorage.getItem('user');

  if (!storedUser) return;

  const user = JSON.parse(storedUser);

  const userId = user.id;

  console.log("User ID:", userId);

  this.http.get<any[]>(`http://localhost:8080/bookings/user/${userId}`)
    .subscribe(data => {
      console.log("Bookings:", data);
      this.bookings = data;
    });
      
  }
}