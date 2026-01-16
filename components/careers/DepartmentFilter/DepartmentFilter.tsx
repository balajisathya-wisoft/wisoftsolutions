"use client";

import React from "react";
import style from "./DepartmentFilter.module.css";

interface DepartmentFilterProps {
  departments: any;
  selected: string;
  onChange: (dept: string) => void;
}

const DepartmentFilter: React.FC<DepartmentFilterProps> = ({
  departments,
  selected,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-3 mb-6">
  
      <select
        id="department"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className={`bg-gray-900 border border-gray-700 text-white text-sm rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all duration-200 ${style.custom_select}`}
      >
        <option value="">All Departments</option>
        {departments.map((dept:any) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DepartmentFilter;
