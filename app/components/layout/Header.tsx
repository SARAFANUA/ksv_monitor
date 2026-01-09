import { Download, MapPin, Moon, Sun, RotateCcw } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { RegionSelect } from '../ui/RegionSelect';

export const Header = ({ ...props }: any) => {
    return (
        <div className="sticky top-0 z-50 p-4 rounded-lg shadow-md mb-6 flex flex-col md:flex-row justify-between items-center gap-4 border-l-4 border-blue-600 dark:border-blue-500 transition-colors bg-(--bg-card)" style={{ backgroundColor: 'var(--bg-card)' }}>

            {/* ЛІВА ЧАСТИНА: Логотип + Назва регіону */}
            <div className="flex items-center gap-4">
                <Logo className="h-10 w-10" textClassName="text-2xl hidden md:block" />

                <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 hidden md:block"></div>

                <div>
                    <h1 className="text-2xl font-extrabold flex items-center gap-2" style={{ color: 'var(--fg-card)' }}>
                        <MapPin className="text-blue-600 dark:text-blue-500" />
                        {props.selectedRegionName}
                    </h1>
                    <p className="text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
                        Оперативний моніторинг станом на <span style={{ color: 'var(--fg-card)' }}>{props.currentDate} {props.lastUpdated && `(${props.lastUpdated})`}</span>
                    </p>
                </div>
            </div>

            {/* ПРАВА ЧАСТИНА: Селект і кнопки */}
            <div data-html2canvas-ignore="true" className="html2canvas-ignore flex gap-4 items-center">
                <button type="button"
                    onClick={props.onRefresh}
                    className="p-2.5 rounded-lg flex items-center justify-center shadow-sm transition-colors active:scale-95 border hover:bg-gray-100 dark:hover:bg-slate-700"
                    style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)', color: 'var(--fg-card)' }}
                    title="Оновити дані"
                >
                    <RotateCcw size={18} />
                </button>

                <RegionSelect
                    options={['Вся Україна', ...props.rawData.map((r: any) => r.region)]}
                    value={props.selectedRegionName}
                    onChange={(newValue) => {
                        const syntheticEvent = { target: { value: newValue } } as React.ChangeEvent<HTMLSelectElement>;
                        props.handleRegionChange(syntheticEvent);
                    }}
                    className="w-64"
                />
                <button type="button" data-html2canvas-ignore="true" onClick={props.onPdfClick} className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg flex gap-2 items-center text-sm font-bold shadow-sm transition-colors active:scale-95">
                    <Download size={18} /> PDF
                </button>

                <div className="relative group">
                    <button
                        onClick={props.toggleTheme}
                        className="p-2.5 rounded-lg flex items-center justify-center shadow-sm transition-colors active:scale-95 border"
                        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}
                    >
                        {props.theme === 'light' ? <Sun size={20} className="text-orange-500" /> : <Moon size={20} className="text-indigo-400" />}
                    </button>
                    <div className="absolute top-full right-0 mt-2 px-3 py-1.5 bg-gray-800 text-white text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                        Налаштування теми
                    </div>
                </div>
            </div>
        </div>
    );
};
