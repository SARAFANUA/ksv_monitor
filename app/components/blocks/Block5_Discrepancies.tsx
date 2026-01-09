
import { InfoTooltip } from '../ui/InfoTooltip';
import { DiffRow } from '../ui/DiffRow';

export const Block5_Discrepancies = ({ data }: any) => {
    return (
        <div className="rounded-xl shadow-md border p-5 overflow-visible transition-colors h-full flex flex-col" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-red-100 dark:border-red-900/50 pb-2 flex items-center leading-tight" style={{ color: 'var(--fg-card)' }}>
                5. Розбіжності: Стат. vs Реєстр
                <InfoTooltip text="Порівняння загальної статистики з даними, внесеними в аркуш 'Місце встановлення'. Якщо цифри червоні - є розбіжність." />
            </h3>
            <div className="space-y-4">
                <DiffRow label="Всього камер" sheet={data.block4.total} report={data.block1.total} />
                <DiffRow label="Оглядові" sheet={data.block4.overview} report={data.block1.overview} />
                <DiffRow label="Номерні" sheet={data.block4.lpr} report={data.block1.lpr} />
                <DiffRow label="Обличчя" sheet={data.block4.face} report={data.block1.face} />
                <DiffRow label="Інші функції" sheet={data.block4.other} report={data.block1.other} />
            </div>
        </div>
    );
};
