import { Course } from '../types/course';

const GITHUB_API_URL = 'https://api.github.com/repos/d3vjamal/organic-chemistry-notes/contents/';

export const fetchCourses = async (): Promise<Course[]> => {
    try {
        const response = await fetch(GITHUB_API_URL);
        if (!response.ok) {
            throw new Error(`Failed to fetch repository contents: ${response.statusText}`);
        }
        const files = await response.json();

        const markdownFiles = files.filter((file: any) => file.name.endsWith('.md'));

        const courses = await Promise.all(
            markdownFiles.map(async (file: any) => {
                const courseResponse = await fetch(file.download_url);
                if (!courseResponse.ok) {
                    throw new Error(`Failed to fetch course content: ${courseResponse.statusText}`);
                }
                const content = await courseResponse.text();
                return {
                    id: file.name.replace('.md', ''),
                    title: file.name.replace('.md', '').replace(/CHAPTER_\d+_/i, '').replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c: string) => c.toUpperCase()),
                    content,
                };
            })
        );

        return courses;
    } catch (error) {
        console.error('Error fetching courses:', error);
        return [];
    }
};