import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LabelList } from 'recharts';
import { InfoTooltip } from '../ui/InfoTooltip';

const COLORS = {
    main: '#3b82f6', // blue-500
    plan: '#cbd5e1', // slate-300
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const plan = payload.find((p: any) => p.dataKey === 'plan');
        const fact = payload.find((p: any) => p.dataKey === 'fact');

        let completionRate = null;
        if (plan && fact && plan.value > 0) {
            completionRate = ((fact.value / plan.value) * 100).toFixed(1);
        }

        return (
            <div className="border p-4 rounded-xl shadow-xl min-w-[200px] z-50" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
                <p className="font-bold mb-3 border-b pb-2 text-lg" style={{ color: 'var(--fg-card)', borderColor: 'var(--border-card)' }}>{label}</p>

                {payload.map((entry: any, index: number) => (
                    <div key={index} className="flex justify-between items-center gap-6 text-sm mb-2 last:mb-0">
                        <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--fg-muted)' }}>
                            <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: entry.color }}></div>
                            {entry.name}:
                        </span>
                        <span className="font-extrabold text-lg" style={{ color: 'var(--fg-card)' }}>
                            {entry.value.toLocaleString('uk-UA')}
                        </span>
                    </div>
                ))}

                {completionRate && (
                    <div className="mt-3 pt-3 border-t flex justify-between items-center -mx-4 -mb-4 px-4 py-2 rounded-b-xl" style={{ backgroundColor: 'var(--bg-card-hover)', borderColor: 'var(--border-card)' }}>
                        <span className="text-xs font-bold tracking-wider" style={{ color: 'var(--fg-muted)' }}>Виконання</span>
                        <span className={`font-extrabold text-base ${parseFloat(completionRate) >= 100 ? 'text-green-600' : 'text-blue-600'}`}>
                            {completionRate}%
                        </span>
                    </div>
                )}
            </div>
        );
    }
    return null;
};

export const Block2_Dynamics = ({ data, theme }: any) => {
    const textColor = theme === 'dark' ? '#9ca3af' : '#475569';
    const labelColor = theme === 'dark' ? '#f3f4f6' : '#2563eb';
    const planColor = theme === 'dark' ? '#d1d5db' : '#64748b';

    // --- ЛОГІКА УМОВНОГО ФОРМАТУВАННЯ ---
    const pct = data.block3.totalPct || 0;

    let badgeClass = '';
    if (pct >= 100) {
        // Зелений (Виконано)
        badgeClass = 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800';
    } else if (pct >= 45) {
        // Жовтий (Увага)
        badgeClass = 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800';
    } else {
        // Червоний (Критично)
        badgeClass = 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800';
    }

    return (
        <div className="rounded-xl shadow-md border p-5 overflow-visible transition-colors h-full flex flex-col" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-blue-100 dark:border-blue-900 pb-2 flex items-center" style={{ color: 'var(--fg-card)' }}>
                2. Перспектива 2025 (План/Факт)
                <InfoTooltip text="Порівняння факту з планом. Широка сіра смуга — це План, вузька синя — Факт виконання." />
            </h3>
            <div className="flex-1 min-h-[250px] text-xs font-semibold">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                        { name: 'Всього', fact: data.block3.totalFact, plan: data.block3.totalPlan },
                        { name: 'Оглядові', fact: data.block3.overviewFact, plan: data.block3.overviewPlan },
                        { name: 'Номерні', fact: data.block3.lprFact, plan: data.block3.lprPlan },
                        { name: 'Обличчя', fact: data.block3.faceFact, plan: data.block3.facePlan },
                        { name: 'Інше', fact: data.block3.otherFact, plan: data.block3.otherPlan },
                    ]} margin={{ top: 25 }} barGap={0}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" tick={{ fill: textColor, fontSize: 12, fontWeight: 600 }} />
                        <YAxis tick={{ fill: textColor, fontSize: 11 }} />
                        <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-card-hover)', opacity: 0.4 }} />

                        <Bar dataKey="plan" name="Заплановано" fill={COLORS.plan} radius={[6, 6, 6, 6]} barSize={48} xAxisId="0">
                            <LabelList
                                dataKey="plan"
                                position="top"
                                fill={planColor}
                                fontSize={11}
                                fontWeight={600}
                                formatter={(val: any) => Number(val) > 0 ? Number(val).toLocaleString('uk-UA') : ''}
                            />
                        </Bar>

                        <Bar dataKey="fact" name="Виконано (Факт)" fill={COLORS.main} radius={[4, 4, 4, 4]} barSize={20} xAxisId="0">
                            <LabelList
                                dataKey="fact"
                                position="top"
                                fill={labelColor}
                                fontSize={12}
                                fontWeight={800}
                                offset={10}
                                formatter={(val: any) => Number(val) > 0 ? Number(val).toLocaleString('uk-UA') : ''}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* ОНОВЛЕНИЙ БЛОК З ДИНАМІЧНИМ КОЛЬОРОМ */}
            <div className="mt-4 text-center">
                <span className={`py-1.5 px-6 rounded-full text-sm font-semibold border transition-colors inline-block ${badgeClass}`}>
                    Загальний % виконання перспективи: <span className="text-lg font-bold ml-1">{pct.toFixed(1)}%</span>
                </span>
            </div>
        </div>
    );
};