import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden flex flex-col">
      <div className="h-40 bg-gradient-to-br from-indigo-100 to-purple-100" />
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between text-sm">
          <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">{course.level}</span>
          <span className="text-gray-500">{course.duration}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
        <p className="text-gray-600 text-sm">by {course.instructor}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Icon name="Star" className="w-4 h-4 text-yellow-400 fill-current" />
            <span>{course.rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Icon name="Users" className="w-4 h-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
        </div>
        <Link to={`/courses/${course.id}`} className="mt-auto bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 active:scale-95 duration-300 text-center">
          View Course
        </Link>
      </div>
    </div>
  );
}