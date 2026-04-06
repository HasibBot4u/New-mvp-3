import { useMemo, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCatalog } from '../contexts/CatalogContext';
import { Skeleton } from '../components/ui/Skeleton';
import { api } from '../lib/api';
import { supabase } from '../lib/supabase';
import { AcademicNavbar } from '../components/layout/AcademicNavbar';

export function VideoListPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { catalog, isLoading } = useCatalog();
  const [, setQuizzes] = useState<any[]>([]);
  const [, setIsLoadingQuizzes] = useState(true);

  const data = useMemo(() => {
    if (!catalog || !chapterId) return null;

    for (const subject of catalog.subjects) {
      for (const cycle of subject.cycles) {
        const chapter = cycle.chapters.find((c: any) => c.id === chapterId);
        if (chapter) {
          return { chapter };
        }
      }
    }
    return null;
  }, [catalog, chapterId]);

  const videos = useMemo(() => {
    if (!data) return [];
    return data.chapter.videos || [];
  }, [data]);

  useEffect(() => {
    if (!videos || videos.length === 0) return;
    
    // Fire prefetch for all videos in this chapter
    // Stagger by 200ms each to avoid hammering the backend
    videos.forEach((video: any, index: number) => {
      setTimeout(() => {
        api.prefetchVideo(video.id);
      }, index * 200);
    });
  }, [videos]);

  useEffect(() => {
    if (chapterId) {
      fetchQuizzes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId]);

  const fetchQuizzes = async () => {
    setIsLoadingQuizzes(true);
    try {
      const { data, error } = await supabase
        .from('quizzes')
        .select('*')
        .eq('chapter_id', chapterId)
        .eq('is_published', true)
        .order('created_at', { ascending: true });
        
      if (error) {
        // Ignore missing table error gracefully
        if (error.code === 'PGRST205' || error.message?.includes('schema cache')) {
          setQuizzes([]);
          return;
        }
        throw error;
      }
      setQuizzes(data || []);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
      setQuizzes([]);
    } finally {
      setIsLoadingQuizzes(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-dark pb-20">
        <div className="h-16 bg-primary" />
        <div className="max-w-4xl mx-auto p-4 space-y-4">
          <Skeleton className="h-8 w-64 mb-6" />
          <Skeleton className="h-24 w-full rounded-2xl" />
          <div className="space-y-3 mt-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface-dark p-4">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Chapter Not Found</h2>
        <p className="text-text-secondary mb-6">The chapter you are looking for does not exist.</p>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  const { chapter } = data;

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

        <h1 className="text-center text-2xl font-medium text-blue-500 mb-10">
          {chapter.name}
        </h1>
        
        {videos.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 font-medium">No classes available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videos.map((video: any, index: number) => (
              <div 
                key={video.id} 
                className="bg-[#dbeafe] rounded-xl overflow-hidden shadow-sm flex flex-col"
              >
                <img 
                  src="https://picsum.photos/seed/class/400/200"
                  alt={video.title}
                  className="w-full h-40 object-cover" 
                />
                
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-[#1e1b4b] font-medium text-base mb-4">
                    Class {index + 1} : {video.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-2">
                    Lesson Materials:
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <button className="px-3 py-1 rounded-full text-xs font-medium border border-blue-500 text-blue-600 bg-white">
                      Lecture Sheet
                    </button>
                    <button className="px-3 py-1 rounded-full text-xs font-medium border border-purple-500 text-purple-600 bg-white">
                      Practice Sheet
                    </button>
                    <button className="px-3 py-1 rounded-full text-xs font-medium border border-green-500 text-green-600 bg-white">
                      Solution Sheet
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => navigate(`/watch/${video.id}`)}
                    className="mt-auto w-full bg-[#166534] hover:bg-[#15803d] text-white font-medium py-2 rounded-lg text-sm transition-colors"
                  >
                    Play Video
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
