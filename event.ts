import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  events = [

    {
      id: 1,
      name: "Tech Conference",
      category: "Technology",
      date: "2026-05-10",
      location: "Bangalore",
      price: "₹500",
      description: "A large gathering of developers and tech enthusiasts exploring AI, cloud computing and cybersecurity.",
      guests: "Sundar Pichai, Satya Nadella",
      schedule: "9 AM Keynote | 11 AM AI Workshop | 2 PM Panel Discussion | 4 PM Networking"
    },

    {
      id: 2,
      name: "Music Festival",
      category: "Music",
      date: "2026-06-15",
      location: "Chennai",
      price: "₹800",
      description: "A vibrant music festival featuring live performances by top singers and bands.",
      guests: "Arijit Singh, Shreya Ghoshal",
      schedule: "5 PM Opening | 7 PM Live Concert | 10 PM DJ Night"
    },

    {
      id: 3,
      name: "Startup Meetup",
      category: "Business",
      date: "2026-07-20",
      location: "Hyderabad",
      price: "₹300",
      description: "Entrepreneurs and investors gather to discuss startup ideas and innovations.",
      guests: "Narayana Murthy, Ritesh Agarwal",
      schedule: "9 AM Networking | 11 AM Startup Pitch | 3 PM Investor Panel"
    }

  ];

  getEventById(id: number) {
    return this.events.find(event => event.id === id);
  }

}
