
export const StatBox = ({ label, value, color, main }: any) => {
    const bgMap: any = {
        blue: 'bg-blue-50 dark:bg-blue-900/20',
        purple: 'bg-purple-50 dark:bg-purple-900/20',
        red: 'bg-red-50 dark:bg-red-900/20',
        yellow: 'bg-yellow-50 dark:bg-yellow-900/20',
        green: 'bg-green-50 dark:bg-green-900/20'
    };
    const textMap: any = {
        blue: 'text-blue-700 dark:text-blue-300',
        purple: 'text-purple-700 dark:text-purple-300',
        red: 'text-red-700 dark:text-red-300',
        yellow: 'text-yellow-700 dark:text-yellow-300',
        green: 'text-green-700 dark:text-green-300'
    };
    const borderMap: any = {
        blue: 'border-blue-100 dark:border-blue-800',
        purple: 'border-purple-100 dark:border-purple-800',
        red: 'border-red-100 dark:border-red-800',
        yellow: 'border-yellow-200 dark:border-yellow-800',
        green: 'border-green-100 dark:border-green-800'
    };

    return (
        <div className={`${bgMap[color]} p-4 rounded-xl border ${borderMap[color]} flex flex-col items-center justify-center text-center shadow-sm`}>
            <span className="text-xs font-semibold text-gray-500 tracking-wider mb-1">{label}</span>
            <span className={`font-extrabold ${main ? 'text-3xl' : 'text-2xl'} ${textMap[color]}`}>{value.toLocaleString('uk-UA')}</span>
        </div>
    );
};
