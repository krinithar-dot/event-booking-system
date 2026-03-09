import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../event';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule],
  templateUrl: './event-detail.html',
  styleUrls: ['./event-detail.css']
})
export class EventDetail {

  event: any;   // this defines the event object

  constructor(
    private route: ActivatedRoute,
    private EventService: EventService
  ) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.EventService.getEventById(id);

  }

}
