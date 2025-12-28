import React from 'react';
import CourseCard from './CourseCard';

const mock = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: ['Complete Web Development Bootcamp', 'Data Science with Python', 'UI/UX Masterclass', 'Digital Marketing Strategy', 'Advanced React Patterns', 'Machine Learning A-Z'][i % 6],
  instructor: ['Alice Brown', 'Bob Green', 'Clara White', 'Dan Black', 'Eva Blue', 'Frank Yellow'][i % 6],
  duration: ['6 weeks', '8 weeks', '4 weeks', '5 weeks', '10 weeks', '12 weeks'][i % 6],
  level: ['Beginner', 'Intermediate', 'Advanced'][i % 3],
  rating: (4.5 + Math.random() * 0.5).toFixed(1),
  students: Math.floor(2000 + Math.random() * 18000),
  thumbnail: `course_${(i % 3) + 1}.jpg`,
}));

export default function CourseGrid({ search, filters, page }) {
  // TODO: connect API endpoint /api/courses with search, filters, page
  const [loading, setLoading] = React.useState(false);
  const [courses, setCourses] = React.useState(mock);

  React.useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      let data = mock;
      if (search) data = data.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));
      if (filters.level) data = data.filter(c => c.level === filters.level);
      setCourses(data);
      setLoading(false);
    }, 400);
  }, [search, filters]);

  if (loading) return <p className="text-gray-600">Loading courses...</p>;
  if (!courses.length) return <p className="text-gray-600">No courses found.</p>;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(c => <CourseCard key={c.id} course={c} />)}
    </div>
  );
}