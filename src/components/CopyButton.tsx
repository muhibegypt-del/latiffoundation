import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from './shared';

interface CopyButtonProps {
    textToCopy: string;
    label?: string;
    className?: string;
}

export function CopyButton({ textToCopy, label = 'Copy', className = '' }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    return (
        <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className={`flex items-center gap-2 text-xs uppercase tracking-wider ${className}`}
        >
            {copied ? (
                <>
                    <Check size={14} className="text-teal-600" />
                    <span className="text-teal-600">Copied</span>
                </>
            ) : (
                <>
                    <Copy size={14} />
                    <span>{label}</span>
                </>
            )}
        </Button>
    );
}
