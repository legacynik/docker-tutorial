
import React from 'react';
import { Section, ContentItem } from '../types';
import CodeBlock from './CodeBlock';
import * as Diagrams from './Diagrams';

interface ContentDisplayProps {
    section: Section;
    chapterTitle: string;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ section, chapterTitle }) => {
    const renderContentItem = (item: ContentItem, index: number) => {
        switch (item.type) {
            case 'heading':
                const Tag = `h${item.level}` as keyof JSX.IntrinsicElements;
                return <Tag key={index} className="text-white font-bold mt-8 mb-4 border-b border-slate-700 pb-2">{item.text}</Tag>;
            case 'paragraph':
                return <p key={index} className="my-4 leading-relaxed text-slate-300" dangerouslySetInnerHTML={{ __html: item.text }} />;
            case 'list':
                return (
                    <ul key={index} className="my-4 list-disc list-inside space-y-2 pl-4 text-slate-300">
                        {item.items.map((li, i) => <li key={i} dangerouslySetInnerHTML={{ __html: li }} />)}
                    </ul>
                );
            case 'code':
                return <CodeBlock key={index} code={item.code} language={item.language} />;
            case 'diagram':
                const DiagramComponent = (Diagrams as any)[item.name];
                return DiagramComponent ? (
                    <div key={index} className="my-8 flex flex-col items-center">
                        <DiagramComponent />
                        {item.caption && <p className="text-sm text-slate-400 mt-2 italic">{item.caption}</p>}
                    </div>
                ) : null;
            case 'quote':
                return (
                    <blockquote key={index} className="my-4 border-l-4 border-blue-400 pl-4 italic text-slate-400">
                        {item.text}
                    </blockquote>
                );
            case 'image_placeholder':
                 return (
                    <div key={index} className="my-6 p-4 border border-dashed border-slate-600 rounded-lg bg-slate-800 flex flex-col items-center justify-center">
                        <img src={item.src} alt={item.alt} className="max-w-full h-auto rounded-md shadow-lg" />
                        <p className="text-sm text-slate-400 mt-2 italic">{item.alt}</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <article id={section.id}>
            <div className="mb-8">
                <p className="text-blue-400 font-semibold">{chapterTitle}</p>
                <h1 className="text-4xl font-extrabold text-white mt-1">{section.title}</h1>
            </div>
            {section.content.map(renderContentItem)}
        </article>
    );
};

export default ContentDisplay;
