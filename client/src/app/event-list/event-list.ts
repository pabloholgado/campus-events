
import { Component, computed, inject, signal } from '@angular/core';
import { CampusEvent } from '../campus-event';
import { EventApi } from '../event-api';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private api = inject(EventApi);

  events = signal<CampusEvent[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  search = signal('');

  visibleEvents = computed(() => {
    const q = this.search().toLowerCase();
    return this.events().filter((e) =>
      e.title.toLowerCase().includes(q)
    );
  });

  constructor() {
    this.api.getAll().subscribe({
      next: (events) => {
        this.events.set(events);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load events. Is the server running?');
        this.loading.set(false);
      },
    });
  }
}
