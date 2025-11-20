
import React from 'react';
import * as Lucide from 'lucide-react';
import { Chapter } from '../types';

interface SidebarProps {
    chapters: Chapter[];
    activeSectionId: string;
    onSectionSelect: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ chapters, activeSectionId, onSectionSelect }) => {
    
    const Icon = ({ name, ...props }: {name: string} & Lucide.LucideProps) => {
        const LucideIcon = (Lucide as any)[name];
        if (!LucideIcon) return <Lucide.Book size={18} {...props} />;
        return <LucideIcon {...props} />;
    };

    return (
        <div className="h-full flex flex-col">
            <div className="p-4 border-b border-slate-800">
                <h1 className="text-2xl font-bold text-white">Corso Docker</h1>
                <p className="text-sm text-slate-400">Guida immersiva</p>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-6">
                {chapters.map((chapter) => (
                    <div key={chapter.id}>
                        <h2 className="flex items-center gap-3 mb-3 text-sm font-semibold text-slate-400 uppercase tracking-wider">
                            <Icon name={chapter.icon} className="text-blue-400" size={18} />
                            {chapter.title}
                        </h2>
                        <ul className="space-y-1">
                            {chapter.sections.map((section) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onSectionSelect(section.id);
                                        }}
                                        className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                                            activeSectionId === section.id
                                                ? 'bg-blue-500/20 text-blue-300 font-medium'
                                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                        }`}
                                    >
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
