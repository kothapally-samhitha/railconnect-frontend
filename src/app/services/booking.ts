import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private baseUrl = 'http://localhost:8080/bookings';

  constructor(private http: HttpClient) {}

  book(userId: number, trainNumber: number, booking: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/user/${userId}/train/${trainNumber}`, booking);
  }

  getUserBookings(userId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/user/${userId}`);
  }
}