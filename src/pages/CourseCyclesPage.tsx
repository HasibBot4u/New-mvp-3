import { useNavigate, useParams } from 'react-router-dom';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';
import { Users, ArrowLeft } from 'lucide-react';

export function CourseCyclesPage() {
  const navigate = useNavigate();
  const { subjectId } = useParams();

  const cycles = [
    { id: '1', name: 'Cycle-1', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 10597, enrolled: true, image: 'https://picsum.photos/seed/phys1/400/300' },
    { id: '2', name: 'Cycle-2', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 10177, enrolled: true, image: 'https://picsum.photos/seed/phys2/400/300' },
    { id: '3', name: 'Cycle-3', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 3615, enrolled: false, image: 'https://picsum.photos/seed/phys3/400/300' },
    { id: '4', name: 'Cycle-4', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 3917, enrolled: true, image: 'https://picsum.photos/seed/phys4/400/300' },
    { id: '5', name: 'Cycle-5', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 1230, enrolled: false, image: 'https://picsum.photos/seed/phys5/400/300' },
    { id: '6', name: 'Cycle-6', title: 'ACS Physics HSC 27 By Apurbo Mashrur', students: 398, enrolled: false, image: 'https://picsum.photos/seed/phys6/400/300' },
  ];

  return (
    <div className="min-h-screen bg-white pb-24 font-sans">
      <AcademicNavbar />
      
      <div className="max-w-4xl mx-auto px-4 mt-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium mb-6 hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft size={14} />
          back
        </button>

        <h1 className="text-center text-2xl font-medium text-blue-500 mb-2">
          ACS Physics HSC 27 By Apurbo Mashrur
        </h1>
        
        <h2 className="text-center text-xl font-medium text-[#312e81] mb-4">
          Course Cycles
        </h2>
        
        <p className="text-center text-gray-500 text-sm mb-10 max-w-lg mx-auto">
          Explore the cycles available in the course and find the perfect fit for your academic learning path.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {cycles.map((cycle) => (
            <div key={cycle.id} className="bg-[#dbeafe] rounded-xl overflow-hidden shadow-sm flex flex-col">
              <img 
                src={cycle.image}
                alt={cycle.name}
                className="w-full aspect-[4/3] object-cover" 
              />
              
              <div className="bg-[#1e1b4b] p-2 flex justify-between items-center">
                <span className="bg-[#6b21a8] text-white text-[10px] px-2 py-1 rounded-md">
                  Physics
                </span>
                <div className="flex items-center gap-1 text-[#22c55e] text-xs font-medium">
                  <Users size={12} />
                  <span>{cycle.students}</span>
                </div>
              </div>
              
              <div className="p-4 flex flex-col flex-grow items-center text-center">
                <h3 className="text-[#1e1b4b] font-medium text-sm leading-snug mb-2 flex-grow">
                  {cycle.title}
                </h3>
                
                <p className="text-[#6b21a8] font-medium text-sm mb-4">
                  {cycle.name}
                </p>
                
                {cycle.enrolled ? (
                  <button 
                    onClick={() => navigate(`/subject/${subjectId}/cycle/${cycle.id}`)}
                    className="w-full bg-[#166534] hover:bg-[#15803d] text-white font-medium py-2 rounded-lg text-sm transition-colors"
                  >
                    View Course
                  </button>
                ) : (
                  <div className="flex gap-2 w-full">
                    <button 
                      className="flex-1 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-medium py-2 rounded-lg transition-colors"
                    >
                      Buy Now
                    </button>
                    <button 
                      className="flex-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-medium py-2 rounded-lg transition-colors"
                    >
                      Access Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
