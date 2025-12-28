import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import CourseGrid from '../components/CourseGrid';
import Pagination from '../components/Pagination';

export default function Courses() {
  const [search, setSearch] = React.useState('');
  const [filters, setFilters] = React.useState({ category: '', level: '', duration: '' });
  const [page, setPage] = React.useState(1);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">All Courses</h1>
            <p className="mt-2 text-gray-600">Find the perfect course to advance your skills.</p>
          </div>
          <SearchBar value={search} onChange={setSearch} />
          <div className="grid md:grid-cols-4 gap-8 mt-8">
            <aside className="md:col-span-1">
              <FilterSidebar filters={filters} setFilters={setFilters} />
            </aside>
            <div className="md:col-span-3">
              <CourseGrid search={search} filters={filters} page={page} />
              <Pagination page={page} setPage={setPage} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}