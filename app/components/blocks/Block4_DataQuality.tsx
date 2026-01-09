
import { MapPin, Search, ShieldCheck } from 'lucide-react';
import { InfoTooltip } from '../ui/InfoTooltip';
import { QualityRow } from '../ui/QualityRow';

export const Block4_DataQuality = ({ data }: any) => {
    return (
        <div className="rounded-xl shadow-md border p-5 overflow-visible transition-colors h-full flex flex-col" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-orange-100 dark:border-orange-900/50 pb-2 flex items-center" style={{ color: 'var(--fg-card)' }}>
                4. Якість даних та Доступ
                <InfoTooltip text="Індикатори наповненості реєстру технічними даними та статус інтеграції." />
            </h3>
            <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider mb-1 mt-1" style={{ color: 'var(--fg-muted)' }}>Якість даних</div>
                <QualityRow
                    title="Відсутні координати"
                    value={data.block5.noCoords}
                    total={data.block4.total}
                    type="error"
                    icon={<MapPin size={18} className="text-red-500" />}
                />
                <QualityRow
                    title="Відсутні азимути"
                    value={data.block5.noAzimuth}
                    total={data.block4.total}
                    type="warning"
                    icon={<Search size={18} className="text-orange-500" />}
                />

                <div className="h-px bg-gray-100 my-3"></div>
                <div className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1" style={{ color: 'var(--fg-muted)' }}>
                    <ShieldCheck size={14} />
                    Доступ до камер
                </div>

                <QualityRow
                    title="Доступ КА (Статистика)"
                    value={data.block5.accessKA}
                    total={data.block1.total}
                    type="success"
                    tooltip="Кількість камер, відеопотік з яких офіційно передається Компетентним Органам (дані зі Статистики)."
                />
                <QualityRow
                    title="Доступ КА (Реєстр)"
                    value={data.block5.accessSheet}
                    total={data.block4.total}
                    type="neutral"
                    tooltip="Кількість камер, де в Реєстрі прямо зазначено про наявність доступу."
                />
                <QualityRow
                    title="Не визначено (Реєстр)"
                    value={data.block5.noAccessInfo}
                    total={data.block4.total}
                    type="neutral"
                    tooltip="Кількість камер, у яких в Реєстрі поле 'Доступ' залишено пустим."
                />
            </div>
        </div>
    );
};
