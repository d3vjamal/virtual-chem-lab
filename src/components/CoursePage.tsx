import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { fetchCourses } from '../data/courses';
import { Course } from '../types/course';

const CoursePage: React.FC = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getCourse = async () => {
            setLoading(true);
            const courses = await fetchCourses();
            const currentCourse = courses.find(c => c.id === courseId);
            setCourse(currentCourse || null);
            setLoading(false);
        };

        getCourse();
    }, [courseId]);

    if (loading) {
        return <div className="container mx-auto px-4 py-8 text-white">Loading...</div>;
    }

    if (!course) {
        return <div className="container mx-auto px-4 py-8 text-white">Course not found.</div>;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
            <div className="mb-8">
                <Link to="/courses" className="text-blue-400 hover:underline">
                    &larr; Back to Courses
                </Link>
            </div>
            <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{course.content}</ReactMarkdown>
            </div>
        </div>
    );
};

export default CoursePage;