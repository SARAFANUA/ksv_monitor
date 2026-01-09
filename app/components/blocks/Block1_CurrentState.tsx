
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LabelList } from 'recharts';
import { InfoTooltip } from '../ui/InfoTooltip';
import { StatBox } from '../ui/StatBox';

const COLORS = {
    main: '#3b82f6', // blue-500
    plan: '#cbd5e1', // slate-300
    success: '#22c55e', // green-500
    warning: '#eab308', // yellow-500
    danger: '#ef4444', // red-500
};

const Block1Tooltip = ({ active, payload, label, total }: any) => {
    if (active && payload && payload.length) {
        const entry = payload[0];
        const value = entry.value;
        const pct = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';

        return (
            <div className="border p-3 rounded-lg shadow-lg min-w-[150px] z-50" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
                <p className="font-bold mb-2 border-b pb-1 text-sm" style={{ color: 'var(--fg-card)', borderColor: 'var(--border-card)' }}>{label}</p>
                <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center text-sm gap-4">
                        <span style={{ color: 'var(--fg-muted)' }}>Кількість:</span>
                        <span className="font-bold" style={{ color: 'var(--fg-card)' }}>{value.toLocaleString('uk-UA')}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm gap-4">
                        <span style={{ color: 'var(--fg-muted)' }}>Частка:</span>
                        <span className="font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-1.5 py-0.5 rounded text-xs">{pct}%</span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

export const Block1_CurrentState = ({ data, theme }: any) => {
    const textColor = theme === 'dark' ? '#9ca3af' : '#475569'; // gray-400 : slate-600
    const labelColor = theme === 'dark' ? '#f3f4f6' : '#1e293b'; // gray-100 : slate-800

    return (
        <div className="rounded-xl shadow-md border p-5 overflow-visible transition-colors h-full flex flex-col" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-blue-100 dark:border-blue-900 pb-2 flex items-center" style={{ color: 'var(--fg-card)' }}>
                1. Поточний стан
                <InfoTooltip text="Загальна кількість камер в системі (Статистика)" />
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
                <StatBox label="Всього камер" value={data.block1.total} color="blue" main />
                <StatBox
                    label="Аналітична складова, %"
                    value={data.block1.analyticsPct.toFixed(1) + '%'}
                    color={
                        data.block1.analyticsPct < 25 ? 'red' :
                            data.block1.analyticsPct < 75 ? 'yellow' : 'green'
                    }
                />
            </div>
            <div className="flex-1 min-h-[220px] text-xs font-semibold">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={[
                        { name: 'Оглядові', value: data.block1.overview },
                        { name: 'Номерні', value: data.block1.lpr },
                        { name: 'Обличчя', value: data.block1.face },
                        { name: 'Інше', value: data.block1.other },
                    ]} margin={{ right: 30 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={80} tick={{ fill: textColor, fontSize: 11, fontWeight: 600 }} />
                        <RechartsTooltip content={<Block1Tooltip total={data.block1.total} />} cursor={{ fill: 'var(--bg-card-hover)', opacity: 0.4 }} />
                        <Bar dataKey="value" fill={COLORS.main} radius={[0, 4, 4, 0]} barSize={24}>
                            <LabelList
                                dataKey="value"
                                position="right"
                                fill={labelColor}
                                fontSize={12}
                                fontWeight={700}
                                formatter={(val: any) => Number(val).toLocaleString('uk-UA')}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
