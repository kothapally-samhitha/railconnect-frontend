import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TrainService } from '../../services/train';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-add-train',
  standalone: true,
  imports: [FormsModule, CommonModule, Navbar],
  templateUrl: './add-train.html'
})
export class AddTrain {

  trainNumber: number = 0;
  trainName: string = '';

  constructor(private trainService: TrainService) {}

  addTrain() {
    const train = {
      trainNumber: this.trainNumber,
      trainName: this.trainName
    };

    this.trainService.addTrain(train).subscribe({
      next: () => alert("Train Added Successfully"),
      error: () => alert("Error adding train")
    });
  }
}