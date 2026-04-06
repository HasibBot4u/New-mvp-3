import { useState } from 'react';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

export function PlannerPage() {
  const [view, setView] = useState('Month');

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans">
      <AcademicNavbar />
      
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CalendarIcon className="text-blue-600" />
            Study Planner
          </h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Calendar Header */}
          <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Today
              </button>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ChevronLeft size={20} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ChevronRight size={20} className="text-gray-600" />
                </button>
              </div>
              <h2 className="text-xl font-bold text-gray-900">April 2026</h2>
            </div>

            <div className="flex bg-gray-100 p-1 rounded-lg">
              {['Month', 'Week', 'Day', 'Agenda'].map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    view === v ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-4">
            <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
              {/* Days of week */}
              {daysOfWeek.map((day) => (
                <div key={day} className="bg-gray-50 py-2 text-center text-sm font-semibold text-gray-700">
                  {day}
                </div>
              ))}
              
              {/* Empty cells for start of month */}
              <div className="bg-white min-h-[120px] p-2"></div>
              <div className="bg-white min-h-[120px] p-2"></div>
              <div className="bg-white min-h-[120px] p-2"></div>
              
              {/* Days */}
              {daysInMonth.map((day) => (
                <div key={day} className={`bg-white min-h-[120px] p-2 border-t border-gray-100 ${day === 15 ? 'bg-blue-50/30' : ''}`}>
                  <div className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-1 ${day === 15 ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
                    {day}
                  </div>
                  
                  {/* Mock Events */}
                  {day === 12 && (
                    <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-1 truncate">
                      10:00 AM Physics Ch 4
                    </div>
                  )}
                  {day === 15 && (
                    <>
                      <div className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded mb-1 truncate">
                        2:00 PM Chem Quiz
                      </div>
                      <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded mb-1 truncate">
                        8:00 PM Math Live
                      </div>
                    </>
                  )}
                  {day === 22 && (
                    <div className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded mb-1 truncate">
                      Assignment Due
                    </div>
                  )}
                </div>
              ))}
              
              {/* Empty cells for end of month */}
              <div className="bg-white min-h-[120px] p-2 border-t border-gray-100"></div>
              <div className="bg-white min-h-[120px] p-2 border-t border-gray-100"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
