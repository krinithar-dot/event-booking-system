import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BookingService } from '../booking';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [NgFor, MatCardModule],
  templateUrl: './bookings.html',
  styleUrls: ['./bookings.css']
})
export class Bookings {

  bookings: any[] = [];

  constructor(private bookingService: BookingService){
    this.bookings = this.bookingService.getBookings();
  }

}
