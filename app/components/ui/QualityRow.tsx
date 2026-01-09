
import { InfoTooltip } from './InfoTooltip';

export const QualityRow = ({ title, value, total, type, icon, tooltip }: any) => {
    const styles: any = {
        error: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
        warning: 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800',
        success: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-100 dark:border-green-800',
        neutral: 'bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600',
    };

    const pct = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';

    return (
        <div className="flex items-center justify-between py-2 border-b box-border last:border-0 hover:bg-(--bg-card-hover) transition-colors px-2 rounded" style={{ borderColor: 'var(--border-card)' }}>
            <div className="flex items-center gap-2">
                {icon}
                <div className="text-sm font-medium flex items-center gap-1 cursor-help" style={{ color: 'var(--fg-card)' }}>
                    {title}
                    {tooltip && <InfoTooltip text={tooltip} />}
                </div>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--fg-muted)' }}>{pct}%</span>
                <div className={`px-2 py-0.5 rounded text-sm font-bold border ${styles[type]}`}>
                    {value.toLocaleString('uk-UA')}
                </div>
            </div>
        </div>
    );
};
