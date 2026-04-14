export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  description: string;
}

export interface CreateCalendarEventDto {
  title: string;
  date: string;
  description: string;
}
