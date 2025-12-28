import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const courses = [
  { id: 1, title: 'React Development', instructor: 'Jane Doe', duration: '8 weeks', level: 'Intermediate', rating: 4.8, students: 12340 },
  { id: 2, title: 'Python for Data Science', instructor: 'John Smith', duration: '10 weeks', level: 'Beginner', rating: 4.9, students: 18230 },
  { id: 3, title: 'UI/UX Design Fundamentals', instructor: 'Anna Lee', duration: '6 weeks', level: 'Beginner', rating: 4.7, students: 9870 },
];

export default function FeaturedCourses() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Featured Courses</h2>
            <p className="mt-2 text-gray-600">Hand-picked selections to get you started.</p>
          </div>
          <Link to="/courses" className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2 duration-300">
            View all <Icon name="ArrowRight" className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map(c => (
            <div key={c.id} className="bg-white rounded-2xl shadow hover:shadow-xl duration-300 overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-indigo-100 to-purple-100" />
              <div className="p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">{c.level}</span>
                  <span className="text-gray-500">{c.duration}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{c.title}</h3>
                <p className="text-gray-600">by {c.instructor}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Icon name="Star" className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{c.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Icon name="Users" className="w-4 h-4" />
                    <span>{c.students.toLocaleString()}</span>
                  </div>
                </div>
                <Link to={`/courses/${c.id}`} className="mt-2 bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 active:scale-95 duration-300 text-center">Enroll Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}