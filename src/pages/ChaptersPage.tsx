import { useMemo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCatalog } from '../contexts/CatalogContext';
import { Skeleton } from '../components/ui/Skeleton';
import { supabase } from '../lib/supabase';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';

export function ChaptersPage() {
  const { cycleId } = useParams<{ cycleId: string }>();
  const navigate = useNavigate();
  const { catalog, isLoading } = useCatalog();
  const [, setQuizCounts] = useState<Record<string, number>>({});

  const data = useMemo(() => {
    if (!catalog || !cycleId) return null;

    for (const subject of catalog.subjects) {
      const cycle = subject.cycles.find((c: any) => c.id === cycleId);
      if (cycle) {
        return { cycle };
      }
    }
    return null;
  }, [catalog, cycleId]);

  useEffect(() => {
    if (data?.cycle?.chapters) {
      const fetchQuizCounts = async () => {
        try {
          const chapterIds = data.cycle.chapters.map((c: any) => c.id);
          const { data: quizzes, error } = await supabase
            .from('quizzes')
            .select('chapter_id')
            .in('chapter_id', chapterIds)
            .eq('is_published', true);
            
          if (error) throw error;
          
          const counts: Record<string, number> = {};
          quizzes?.forEach(q => {
            counts[q.chapter_id] = (counts[q.chapter_id] || 0) + 1;
          });
          setQuizCounts(counts);
        } catch (error: any) {
          if (error.code !== 'PGRST205') {
            console.error('Error fetching quiz counts:', error);
          }
        }
      };
      fetchQuizCounts();
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-dark pb-20">
        <div className="h-16 bg-primary" />
        <div className="max-w-4xl mx-auto p-4 space-y-4">
          <Skeleton className="h-8 w-64 mb-6" />
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface-dark p-4">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Cycle Not Found</h2>
        <p className="text-text-secondary mb-6">The cycle you are looking for does not exist.</p>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  const { cycle } = data;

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
          {cycle.name}
        </h1>
        
        <h2 className="text-center text-xl font-medium text-[#312e81] mb-10">
          Chapters
        </h2>
        
        {cycle.chapters.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 font-medium">No chapters available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {cycle.chapters.map((chapter: any, index: number) => (
              <div 
                key={chapter.id} 
                onClick={() => navigate(`/chapter/${chapter.id}`)}
                className="bg-[#0f172a] rounded-xl overflow-hidden shadow-sm flex flex-col aspect-square cursor-pointer hover:opacity-90 transition-opacity relative"
                style={{
                  backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")',
                  backgroundSize: 'cover'
                }}
              >
                <div className="bg-black/40 p-3">
                  <h3 className="text-white text-sm font-medium">
                    Chapter {index + 1}: {chapter.name}
                  </h3>
                </div>
                
                <div className="flex-grow flex items-center justify-center p-4">
                  <h2 className="text-yellow-400 text-2xl font-bold text-center">
                    {chapter.name}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
