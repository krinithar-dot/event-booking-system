import { Routes } from '@angular/router';

import { EventList } from './event-list/event-list';
import { EventDetail } from './event-detail/event-detail';
import { BookingForm } from './booking-form/booking-form';
import { Bookings } from './bookings/bookings';

export const routes: Routes = [

  { path: '', component: EventList },

  { path: 'events', component: EventList },

  { path: 'event/:id', component: EventDetail },

  { path: 'book/:id', component: BookingForm },

  { path: 'bookings', component: Bookings }

];
