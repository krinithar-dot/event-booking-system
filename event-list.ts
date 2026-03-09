import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [NgFor, MatCardModule, RouterLink, MatButtonModule],
  templateUrl: './event-list.html',
  styleUrls: ['./event-list.css']
})
export class EventList {

  events = [

    {
      id: 1,
      name: "Tech Conference",
      category: "Technology",
      date: "2026-05-10",
      location: "Bangalore",
      price: "₹500"
    },

    {
      id: 2,
      name: "Music Festival",
      category: "Music",
      date: "2026-06-15",
      location: "Chennai",
      price: "₹800"
    },

    {
      id: 3,
      name: "Startup Meetup",
      category: "Business",
      date: "2026-07-20",
      location: "Hyderabad",
      price: "₹300"
    },



{
  id: 4,
  name: "DJ Night Party",
  category: "Entertainment",
  date: "2026-05-10",
  location: "Bangalore",
  price: "₹1500"
},

{
  id: 5,
  name: "Entrepreneurship Summit",
  category: "Business",
  date: "2026-09-12",
  location: "Chennai",
  price: "₹4800"
},

{
  id: 6,
  name: "Cultural Fest",
  category: "Cultural",
  date: "2026-07-18",
  location: "Hyderabad",
  price: "₹4300"
},

{
  id: 7,
  name: "Art Exhibition",
  category: "Art",
  date: "2026-08-05",
  location: "Mumbai",
  price: "₹400"
},

{
  id: 8,
  name: "Food Carnival",
  category: "Food",
  date: "2026-09-10",
  location: "Delhi",
  price: "₹350"
}

]



}
