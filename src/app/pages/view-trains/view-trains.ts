import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-view-trains',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './view-trains.html'
})
export class ViewTrains implements OnInit {

  trains: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
  this.loadTrains();
}

loadTrains() {
  this.http.get<any[]>('http://localhost:8080/trains/all')
    .subscribe(data => {
      console.log("Trains loaded:", data);
      this.trains = data;
    });
  }
}