import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BookingService } from '../booking';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './booking-form.html',
  styleUrls: ['./booking-form.css']
})
export class BookingForm {

  name = '';
  email = '';
  tickets = '';

  constructor(private bookingService: BookingService) {}

  submitBooking(){

    const booking = {
      name: this.name,
      email: this.email,
      tickets: this.tickets
    };

    this.bookingService.addBooking(booking);

    alert("Booking Successful!");

    this.name = '';
    this.email = '';
    this.tickets = '';

  }

}
