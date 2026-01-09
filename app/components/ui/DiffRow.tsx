
import { CheckCircle } from 'lucide-react';

export const DiffRow = ({ label, sheet, report }: any) => {
    const diff = sheet - report;
    const isGood = diff === 0;

    return (
        <div className="flex items-center justify-between py-3 border-b box-border last:border-0 hover:bg-(--bg-card-hover) transition-colors px-2 rounded" style={{ borderColor: 'var(--border-card)' }}>
            <div className="text-sm font-bold" style={{ color: 'var(--fg-card)' }}>{label}</div>
            <div className="flex items-center gap-4">
                <div className="text-xs text-right leading-snug">
                    <div style={{ color: 'var(--fg-muted)' }}>Реєстр: <span className="font-bold text-sm ml-1" style={{ color: 'var(--fg-card)' }}>{sheet.toLocaleString('uk-UA')}</span></div>
                    <div style={{ color: 'var(--fg-muted)' }}>Стат.: <span className="font-bold text-sm ml-1" style={{ color: 'var(--fg-card)' }}>{report.toLocaleString('uk-UA')}</span></div>
                </div>
                <div className={`flex items-center justify-center min-w-[50px] h-9 rounded-lg border ${isGood ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400'}`}>
                    {isGood ? <CheckCircle size={20} /> : <span className="font-extrabold text-sm">{diff > 0 ? `+${diff}` : diff}</span>}
                </div>
            </div>
        </div>
    );
};
