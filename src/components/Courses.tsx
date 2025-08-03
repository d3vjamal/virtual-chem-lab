import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCourses } from '../data/courses';
import { Course } from '../types/course';

const Courses: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getCourses = async () => {
            setLoading(true);
            const fetchedCourses = await fetchCourses();
            setCourses(fetchedCourses);
            setLoading(false);
        };

        getCourses();
    }, []);

    if (loading) {
        return <div className="container mx-auto px-4 py-8 text-white">Loading...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8 text-white">
            <h1 className="text-4xl font-bold mb-8">Courses</h1>
            <div className="bg-gray-800 rounded-lg p-6">
                <h2 className="text-3xl font-bold mb-6">Course Index</h2>
                <ul className="space-y-4">
                    {courses.map((course, index) => (
                        <li key={course.id} className="border-b border-gray-700 pb-4">
                            <Link to={`/courses/${course.id}`} className="flex items-center justify-between hover:bg-gray-700 p-4 rounded-lg transition-colors">
                                <div>
                                    <span className="text-lg font-bold text-blue-400 mr-4">Chapter {index + 1}</span>
                                    <span className="text-xl capitalize">{course.title}</span>
                                </div>
                                <span className="text-gray-400">Page {index + 1}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Courses;