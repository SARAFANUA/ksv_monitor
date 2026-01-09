
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { InfoTooltip } from '../ui/InfoTooltip';

const COLORS = {
    success: '#22c55e', // green-500
    warning: '#eab308', // yellow-500
    danger: '#ef4444', // red-500
};

// Reusing Logic from Block 1 Tooltip but adapted if needed (currently same implementation)
const TechTooltip = ({ active, payload, label, total }: any) => {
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

export const Block3_TechState = ({ data }: any) => {
    return (
        <div className="rounded-xl shadow-md border p-5 overflow-visible transition-colors h-full flex flex-col" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <h3 className="text-lg font-bold mb-4 border-b-2 border-gray-100 dark:border-gray-700 pb-2 flex items-center" style={{ color: 'var(--fg-card)' }}>
                3. Технічний стан
                <InfoTooltip text="Розподіл камер за працездатністю." />
            </h3>
            <div className="flex-1 min-h-[220px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={[
                                { name: 'Працюють', value: data.block6.working },
                                { name: 'Не працюють', value: data.block6.tempNotWorking },
                                { name: 'Знищені', value: data.block6.destroyed },
                            ]}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={4}
                            dataKey="value"
                        >
                            <Cell fill={COLORS.success} />
                            <Cell fill={COLORS.warning} />
                            <Cell fill={COLORS.danger} />
                        </Pie>
                        <RechartsTooltip content={<TechTooltip total={data.block6.working + data.block6.tempNotWorking + data.block6.destroyed} />} cursor={{ fill: 'none' }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-2 text-sm text-center font-medium">
                <div className="bg-green-100 py-2 px-1 rounded-lg text-green-800">
                    Працюють<br /><span className="text-lg font-bold">{data.block6.working.toLocaleString('uk-UA')}</span>
                </div>
                <div className="bg-red-100 py-2 px-1 rounded-lg text-red-800">
                    Проблемні<br /><span className="text-lg font-bold">{(data.block6.tempNotWorking + data.block6.destroyed).toLocaleString('uk-UA')}</span>
                </div>
            </div>
        </div>
    );
};
