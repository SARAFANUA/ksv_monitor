
import { Info } from 'lucide-react';

export const InfoTooltip = ({ text }: { text: string }) => (
    <div className="group/tooltip relative inline-block ml-2">
        <Info size={16} className="text-gray-400 hover:text-blue-500 cursor-help transition-colors" />
        <div className="invisible group-hover/tooltip:visible opacity-0 group-hover/tooltip:opacity-100 transition-opacity absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 rounded-lg shadow-xl border pointer-events-none text-center leading-relaxed" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--fg-card)', borderColor: 'var(--border-card)' }}>
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent" style={{ borderTopColor: 'var(--bg-card)' }}></div>
        </div>
    </div>
);
