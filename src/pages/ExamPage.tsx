import { useState } from 'react';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';
import { Search, ChevronDown, CheckCircle2 } from 'lucide-react';

export function ExamPage() {
  const [activeTab, setActiveTab] = useState('Quick Access');

  const practiceExams = [
    {
      id: '1',
      title: 'ACS HSC Physics | Cycle 02 | WEP MCQ Mega (Practice)',
      topic: 'Physics',
      duration: '25 Min',
      mark: '25',
      syllabus: 'Full Syllabus',
      mcqCount: '25 MCQ',
    },
    {
      id: '2',
      title: 'ACS HSC Physics | Cycle 02 | WEP MCQ Mega (Practice)',
      topic: 'Physics',
      duration: '25 Min',
      mark: '25',
      syllabus: 'Full Syllabus',
      mcqCount: '25 MCQ',
    },
    {
      id: '3',
      title: 'ACS HSC Physics | Cycle 02 | WEP MCQ Mega (Practice)',
      topic: 'Physics',
      duration: '25 Min',
      mark: '25',
      syllabus: 'Full Syllabus',
      mcqCount: '25 MCQ',
    },
    {
      id: '4',
      title: 'ACS HSC Physics | Cycle 02 | WEP MCQ Mega (Practice)',
      topic: 'Physics',
      duration: '25 Min',
      mark: '25',
      syllabus: 'Full Syllabus',
      mcqCount: '25 MCQ',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans">
      <AcademicNavbar />
      
      <div className="max-w-5xl mx-auto px-4 mt-6">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            onClick={() => setActiveTab('Quick Access')}
            className={`px-6 py-3 font-semibold text-sm transition-colors relative ${
              activeTab === 'Quick Access' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Quick Access
            {activeTab === 'Quick Access' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
          <button 
            onClick={() => setActiveTab('Upcoming Exams')}
            className={`px-6 py-3 font-semibold text-sm transition-colors relative ${
              activeTab === 'Upcoming Exams' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Upcoming Exams
            {activeTab === 'Upcoming Exams' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>

        {/* Live Exam Banner */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8 flex items-center gap-3">
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wide">
            Live Exam
          </span>
          <span className="text-gray-700 font-medium text-sm">
            No Exam available
          </span>
        </div>

        {/* Exam Section Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Exam Section</h2>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <select className="w-full appearance-none bg-gray-50 border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium">
              <option>Select Course</option>
              <option>Physics</option>
              <option>Chemistry</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          </div>
          
          <div className="flex-1 relative">
            <input 
              type="date" 
              className="w-full bg-gray-50 border border-gray-300 text-gray-700 py-2.5 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
            />
          </div>
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-8 rounded-lg transition-colors text-sm">
            Apply
          </button>
        </div>

        <p className="text-blue-600 text-sm font-semibold mb-8 cursor-pointer hover:underline">
          Didn't find all courses? Click here
        </p>

        {/* Live Exams List */}
        <h3 className="text-xl font-bold text-gray-900 mb-4">Live Exams</h3>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8">
          <p className="text-yellow-800 font-medium text-sm">No Exam available</p>
        </div>

        {/* Practice Exams List */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h3 className="text-xl font-bold text-gray-900">Practice Exams</h3>
          <div className="relative w-full sm:w-72">
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full bg-white border border-gray-300 text-gray-700 py-2 pl-10 pr-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {practiceExams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-col">
              <div className="mb-3">
                <span className="bg-yellow-100 text-yellow-800 text-[11px] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
                  Practice Exam
                </span>
              </div>
              
              <h4 className="text-gray-900 font-bold text-[15px] leading-snug mb-4">
                {exam.title}
              </h4>
              
              <div className="bg-gray-50 rounded-lg p-3 mb-5 grid grid-cols-3 gap-2 text-center border border-gray-200">
                <div>
                  <p className="text-gray-500 text-[11px] uppercase font-bold mb-1">Topic</p>
                  <p className="text-gray-900 text-sm font-bold">{exam.topic}</p>
                </div>
                <div className="border-l border-r border-gray-200">
                  <p className="text-gray-500 text-[11px] uppercase font-bold mb-1">Duration</p>
                  <p className="text-gray-900 text-sm font-bold">{exam.duration}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-[11px] uppercase font-bold mb-1">Mark</p>
                  <p className="text-gray-900 text-sm font-bold">{exam.mark}</p>
                </div>
              </div>
              
              <div className="flex flex-col gap-2.5 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span>{exam.syllabus}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 font-medium">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span>{exam.mcqCount}</span>
                </div>
              </div>
              
              <button className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
                Go to Exam
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
