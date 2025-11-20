
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ContentDisplay from './components/ContentDisplay';
import { courseData } from './data/courseData';
import { Chapter, Section } from './types';

const App: React.FC = () => {
    const [activeSectionId, setActiveSectionId] = useState<string>('intro-storia');
    const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const activeChapter = courseData.find(chapter => chapter.sections.some(s => s.id === activeSectionId));
    const activeSection = activeChapter?.sections.find(s => s.id === activeSectionId);

    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTo(0, 0);
        }
        if (window.innerWidth < 1024) {
            setIsSidebarOpen(false);
        }
    }, [activeSectionId]);

    const handleSectionSelect = (id: string) => {
        setActiveSectionId(id);
    };

    return (
        <div className="flex h-screen bg-slate-900 text-slate-200">
            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700 z-40 h-16 flex items-center px-4">
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-300 hover:text-blue-400">
                    {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <h1 className="ml-4 text-lg font-bold text-white truncate">
                    {activeSection?.title || 'Corso Docker'}
                </h1>
            </header>

            {/* Sidebar */}
            <div className={`fixed lg:relative top-16 lg:top-0 left-0 h-[calc(100vh-4rem)] lg:h-screen w-72 lg:w-80 bg-slate-900 border-r border-slate-800 z-30 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
                <Sidebar
                    chapters={courseData}
                    activeSectionId={activeSectionId}
                    onSectionSelect={handleSectionSelect}
                />
            </div>

            {/* Main Content */}
            <main ref={contentRef} className="flex-1 overflow-y-auto pt-16 lg:pt-0">
                <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
                    {activeSection && activeChapter ? (
                        <ContentDisplay section={activeSection} chapterTitle={activeChapter.title} />
                    ) : (
                        <div className="text-center py-20">
                            <h2 className="text-2xl font-bold text-white">Sezione non trovata</h2>
                            <p className="mt-2 text-slate-400">Seleziona un argomento dalla barra laterale per iniziare.</p>
                        </div>
                    )}
                </div>
                 <footer className="text-center p-4 text-sm text-slate-500 border-t border-slate-800 mt-8">
                    <p>Applicazione generata per un corso immersivo su Docker.</p>
                </footer>
            </main>
        </div>
    );
};

export default App;
