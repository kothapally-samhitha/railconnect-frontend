import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking';
import { Router } from '@angular/router';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './book.html'
})
export class Book implements OnInit {

  train: any;
  dateOfTravel: string = '';
  passengerName: string = '';
  passengerAge: number = 0;

  constructor(
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit() {
    this.train = history.state.train;

    if (!this.train) {
      this.router.navigate(['/view-trains']);
    }
  }

  bookTicket() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const booking = {
      dateOfTravel: this.dateOfTravel,
      passengers: [
        {
          name: this.passengerName,
          age: this.passengerAge,
          category: "1AC"
        }
      ]
    };

    this.bookingService.book(user.id, this.train.trainNumber, booking)
      .subscribe({
        next: () => {
          alert("Booking Successful!");
          this.router.navigate(['/booking-history']);
        },
        error: () => alert("Booking failed")
      });
  }
}