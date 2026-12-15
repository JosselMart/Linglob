import { Course } from '@/types/linglob';
import { ENGLISH_COURSES } from '@/data/englishCourses';
import { FRENCH_COURSES } from '@/data/frenchCourses';

export const COURSES_CATALOG: Course[] = [...ENGLISH_COURSES, ...FRENCH_COURSES];

export const COURSES: Course[] = COURSES_CATALOG;

export function getCourseById(courseId: string): Course | undefined {
  return COURSES_CATALOG.find((course) => course.id === courseId);
}