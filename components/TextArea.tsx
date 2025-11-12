
import React, { useState } from 'react';
import { CopyIcon, LoadingSpinner } from './Icons';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  isLoading?: boolean;
  error?: string | null;
  lang: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  id,
  value,
  isLoading = false,
  error = null,
  readOnly = false,
  lang,
  ...props
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (value) {
      navigator.clipboard.writeText(value.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative flex flex-col h-full min-h-[250px] md:min-h-[300px] bg-slate-900/70 rounded-xl ring-1 ring-slate-700 focus-within:ring-2 focus-within:ring-cyan-500 transition-shadow duration-300 shadow-inner">
      <textarea
        id={id}
        value={value}
        readOnly={readOnly}
        className="w-full h-full p-4 text-lg bg-transparent text-slate-200 resize-none focus:outline-none placeholder-slate-500"
        {...props}
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 rounded-xl">
          <LoadingSpinner />
        </div>
      )}
      {error && !isLoading && (
         <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 rounded-xl p-4">
          <p className="text-red-400 text-center">{error}</p>
        </div>
      )}
      <div className="flex items-center justify-between p-2 border-t border-slate-700/50">
        <span className="text-xs text-slate-500 uppercase font-semibold pl-2">{lang}</span>
        <div className="flex items-center space-x-2">
          {!readOnly && (
            <span className="text-xs text-slate-500 pr-2">
              {value?.toString().length || 0} / 5000
            </span>
          )}
          {readOnly && value && !error && (
            <button
              onClick={handleCopy}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Copy to clipboard"
            >
              <CopyIcon copied={copied} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
