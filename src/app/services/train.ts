import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrainService {

  private baseUrl = 'http://localhost:8080/trains';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  addTrain(train: any): Observable<any> {
    return this.http.post(this.baseUrl + '/add', train);
  }
}