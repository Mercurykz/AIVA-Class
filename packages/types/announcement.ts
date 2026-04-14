export interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
}

export interface CreateAnnouncementDto {
  title: string;
  content: string;
  date: string;
}
