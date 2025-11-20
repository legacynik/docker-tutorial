
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
    code: string;
    language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'bash' }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    };

    return (
        <div className="bg-slate-800 rounded-lg my-6 relative group">
            <div className="flex justify-between items-center px-4 py-2 border-b border-slate-700">
                <span className="text-xs font-sans text-slate-400">{language}</span>
                <button
                    onClick={handleCopy}
                    className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-md opacity-0 group-hover:opacity-100"
                    aria-label="Copy code"
                >
                    {isCopied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                </button>
            </div>
            <pre className="p-4 text-sm overflow-x-auto">
                <code className={`language-${language} text-slate-200`}>
                    {code}
                </code>
            </pre>
        </div>
    );
};

export default CodeBlock;
