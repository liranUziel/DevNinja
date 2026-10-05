import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
    text: string;
    label: string;
    className?: string;
}


export default function CopyButton({ text, label, className }: CopyButtonProps) {
  
    const [copied, setCopied] = useState(false);
    
    const copy = () =>{
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); 
    }

    return (
    <button
        type="button"
        onClick={() => {
          copy();
        }}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] border text-[11px] cursor-pointer transition-colors bg-raised border-line-strong text-muted hover:text-ink"
        >
        {copied ? (
            <>
            <Check className="w-3 h-3 text-emerald-500" />
            <span>Copied</span>
            </>
        ) : (
            <>
            <Copy className="w-3 h-3" />
            <span>{label}</span>
            </>
        )}
    </button>
  );
}