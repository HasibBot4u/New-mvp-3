import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';
import { useCatalog } from '../contexts/CatalogContext';
import { Users, Lock } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();
  const { isLoading } = useCatalog();
  
  const [selectedBatch, setSelectedBatch] = useState('Academic 27');
  const [selectedSubject, setSelectedSubject] = useState('All Subject');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  const subjectFilters = ['All Subject', 'Biology', 'ICT', 'Chemistry', 'Medical', 'Bangla', 'English', 'Others'];

  const availableCourses = [
    { id: '1', name: 'ACS - College Biology Course by BioMission', subject: 'Biology', students: 6757, image: 'https://picsum.photos/seed/bio/400/300' },
    { id: '2', name: 'ACS ICT BATCH DECODER HSC 27', subject: 'ICT', students: 5698, image: 'https://picsum.photos/seed/ict/400/300' },
    { id: '3', name: 'ACS HSC 27 Chemistry by Mottasin Pahlovi', subject: 'Chemistry', students: 2658, image: 'https://picsum.photos/seed/chem1/400/300' },
    { id: '4', name: 'ACS Biology Cycle for HSC 27 by DMC Dreamers', subject: 'Biology', students: 1696, image: 'https://picsum.photos/seed/bio2/400/300' },
    { id: '5', name: 'ACS Presents: Dr. Fahad\'s Signature Series', subject: 'Medical', students: 1397, image: 'https://picsum.photos/seed/med/400/300' },
    { id: '6', name: 'HSC-27 ACS Chemistry powered by ChemShifu', subject: 'Chemistry', students: 857, image: 'https://picsum.photos/seed/chem2/400/300' },
  ];

  const enrolledCourses = [
    { id: 'e1', name: 'ACS Physics HSC 27 By Apurbo Mashrur', subject: 'Physics', image: 'https://picsum.photos/seed/phys/400/300' },
    { id: 'e2', name: 'ACS HSC 27 Higher Math Academic', subject: 'Maths', image: 'https://picsum.photos/seed/math/400/300' },
    { id: 'e3', name: 'ACS HSC 27 Basic to Advance Chemistry by Hemel', subject: 'Chemistry', image: 'https://picsum.photos/seed/chem3/400/300' },
  ];

  const handleEnrollClick = () => {
    alert('Enrollment system coming soon!');
  };

  return (
    <div className="min-h-screen bg-white pb-24 font-sans">
      <AcademicNavbar />
      
      <div className="max-w-4xl mx-auto px-4 mt-6">
        {/* ENROLLED COURSES SECTION */}
        <h2 className="text-center text-xl font-medium mb-6 text-[#115e59]">
          Enrolled Courses
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {enrolledCourses.map((course) => (
            <div key={course.id} className="bg-[#dbeafe] rounded-xl overflow-hidden shadow-sm flex flex-col">
              <img 
                src={course.image}
                alt={course.name}
                className="w-full aspect-[4/3] object-cover" 
              />
              <div className="bg-[#1e1b4b] p-2 flex justify-between items-center">
                <span className="bg-[#312e81] text-white text-[10px] px-2 py-1 rounded-md">
                  Academic 27
                </span>
                <span className="bg-[#6b21a8] text-white text-[10px] px-2 py-1 rounded-md">
                  {course.subject}
                </span>
              </div>
              
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-[#1e1b4b] font-medium text-sm leading-snug mb-4 flex-grow">
                  {course.name}
                </h3>
                <button 
                  onClick={() => navigate(`/subject/${course.id}`)}
                  className="w-full bg-[#166534] hover:bg-[#15803d] text-white font-medium py-2 rounded-lg text-sm transition-colors"
                >
                  View Course
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* AVAILABLE COURSES SECTION */}
        <h2 className="text-center text-xl font-medium mb-6 text-[#312e81]">
          Available Courses
        </h2>

        {/* BATCH FILTER PILLS */}
        <div className="flex justify-center gap-2 mb-4 flex-wrap">
          {['All Batches', 'Academic 27', 'Academic 26'].map(batch => (
            <button 
              key={batch}
              onClick={() => setSelectedBatch(batch)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                selectedBatch === batch
                  ? 'bg-[#312e81] text-white border-[#312e81]'
                  : 'border-[#312e81] text-[#312e81] bg-white'
              }`}
            >
              {batch}
            </button>
          ))}
        </div>

        {/* SUBJECT FILTER PILLS */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {subjectFilters.map(subj => (
            <button 
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                selectedSubject === subj
                  ? 'bg-[#2563eb] text-white border-[#2563eb]'
                  : 'border-[#2563eb] text-[#2563eb] bg-white'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        {/* AVAILABLE COURSE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {availableCourses.map((course) => (
            <div key={course.id} className="bg-[#dbeafe] rounded-xl overflow-hidden shadow-sm flex flex-col">
              <div className="relative">
                <img 
                  src={course.image}
                  alt={course.name}
                  className="w-full aspect-[4/3] object-cover" 
                />
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                  <Lock className="text-white mb-1" size={24} />
                  <span className="text-white text-sm font-medium">
                    Locked
                  </span>
                </div>
              </div>
              
              <div className="bg-[#1e1b4b] p-2 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="bg-[#312e81] text-white text-[10px] px-2 py-1 rounded-md">
                    Academic 27
                  </span>
                  <span className="bg-[#6b21a8] text-white text-[10px] px-2 py-1 rounded-md">
                    {course.subject}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1 text-[#22c55e] text-xs font-medium">
                  <Users size={12} />
                  <span>{course.students}</span>
                </div>
              </div>
              
              <div className="p-4 flex flex-col flex-grow">
                <p className="text-[#1e1b4b] font-medium text-sm leading-snug mb-4 flex-grow">
                  {course.name}
                </p>
                
                <div className="flex gap-2">
                  <button 
                    onClick={handleEnrollClick}
                    className="flex-1 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-medium py-2 rounded-lg transition-colors"
                  >
                    Enroll Now
                  </button>
                  <button 
                    onClick={() => navigate(`/subject/${course.id}`)}
                    className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-medium py-2 rounded-lg transition-colors"
                  >
                    Access Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
