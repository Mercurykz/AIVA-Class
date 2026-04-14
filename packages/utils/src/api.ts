export interface Exam {
	id: string;
	title: string;
	date: string;
	description: string;
}
export async function getExams(token: string): Promise<Exam[]> {
	const res = await api.get<Exam[]>('/exams', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}
export interface Course {
	id: string;
	name: string;
	description: string;
}

export async function getCourses(token: string): Promise<Course[]> {
	const res = await api.get<Course[]>('/courses', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}
import axios from 'axios';

export const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333',
});

export interface Announcement {
	id: string;
	title: string;
	content: string;
	createdAt: string;
}

export async function getAnnouncements(token: string): Promise<Announcement[]> {
	const res = await api.get<Announcement[]>('/announcements', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}
export interface CalendarEvent {
	id: string;
	title: string;
	date: string;
	description: string;
}


export async function getCalendar(token: string): Promise<CalendarEvent[]> {
	const res = await api.get<CalendarEvent[]>('/calendar', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}

export interface Grade {
	id: string;
	value: number;
	description: string;
}

export async function getGrades(token: string): Promise<Grade[]> {
	const res = await api.get<Grade[]>('/grades', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}
export interface Assignment {
	id: string;
	title: string;
	description: string;
	dueDate: string;
}

export async function getAssignments(token: string): Promise<Assignment[]> {
	const res = await api.get<Assignment[]>('/assignments', {
		headers: { Authorization: `Bearer ${token}` },
	});
	return res.data;
}
