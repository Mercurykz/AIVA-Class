import { Injectable } from '@nestjs/common';
import { CreateCalendarEventDto } from './dto/create-calendar-event.dto';
import { CalendarEvent } from './entities/calendar-event.entity';

@Injectable()
export class CalendarService {
  private events: CalendarEvent[] = [];

  findAll(): CalendarEvent[] {
    return this.events;
  }

  findOne(id: number): CalendarEvent | undefined {
    return this.events.find(e => e.id === id);
  }

  create(createCalendarEventDto: CreateCalendarEventDto): CalendarEvent {
    const newEvent: CalendarEvent = {
      id: Date.now(),
      ...createCalendarEventDto,
    };
    this.events.push(newEvent);
    return newEvent;
  }
}
