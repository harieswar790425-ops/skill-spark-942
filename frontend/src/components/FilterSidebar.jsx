import React from 'react';

const options = {
  category: ['Design', 'Development', 'Marketing', 'Business'],
  level: ['Beginner', 'Intermediate', 'Advanced'],
  duration: ['0-4 weeks', '5-8 weeks', '9+ weeks'],
};

export default function FilterSidebar({ filters, setFilters }) {
  const handle = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const clear = () => setFilters({ category: '', level: '', duration: '' });

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Filters</h3>
        <button onClick={clear} className="text-sm text-indigo-600 hover:text-indigo-700 duration-300">Clear all</button>
      </div>
      {Object.entries(options).map(([key, vals]) => (
        <div key={key} className="mb-6">
          <h4 className="text-sm font-medium text-gray-700 mb-2 capitalize">{key}</h4>
          <div className="space-y-2">
            {vals.map(v => (
              <label key={v} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={key}
                  checked={filters[key] === v}
                  onChange={() => handle(key, v)}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-gray-800">{v}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}