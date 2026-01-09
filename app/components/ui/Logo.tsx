'use client';


export const Logo = ({ className = "h-10 w-10", textClassName = "text-2xl" }: { className?: string, textClassName?: string }) => {
    return (
        <div className="flex items-center gap-3 select-none group cursor-default">
            {/* Графічний знак */}
            <div className={`relative flex items-center justify-center ${className} text-blue-600 dark:text-blue-500`}>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full drop-shadow-sm filter transition-all duration-500 group-hover:drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]"
                >
                    {/* 1. Зовнішній Гексагон (Статична база) */}
                    <path
                        d="M12 2L21 7V17L12 22L3 17V7L12 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="opacity-100 transition-all duration-300 group-hover:stroke-[2.5px]"
                    />

                    {/* 2. Анімоване кільце сканування (Обертається) */}
                    {/* origin-center важливий для обертання навколо центру */}
                    <g className="origin-center animate-[spin_6s_linear_infinite]">
                        {/* Пунктирне коло навколо центру */}
                        <circle
                            cx="12"
                            cy="12"
                            r="5.5"
                            stroke="currentColor"
                            strokeWidth="1"
                            strokeDasharray="2 4" // Робить лінію переривчастою
                            className="opacity-60"
                        />
                    </g>

                    {/* 3. Центральне "Ядро" (Пульсує) */}
                    <circle
                        cx="12"
                        cy="12"
                        r="2.5"
                        fill="currentColor"
                        className="animate-pulse" // Tailwind анімація пульсації
                    />

                    {/* 4. Лінії з'єднання (Мерехтять при наведенні) */}
                    <g className="opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                        <path d="M12 2V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M12 22V17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M3 17L7.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M21 7L16.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </g>

                </svg>

                {/* Декоративний блік позаду (світіння) */}
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 w-full h-full -z-10"></div>
            </div>

            {/* Текстова назва */}
            <div className={`font-extrabold tracking-tight leading-none ${textClassName} flex flex-col`}>
                <div className="flex items-center tracking-tighter">
                    <span className="text-gray-900 dark:text-white transition-colors">КСВ</span>
                    <span className="text-blue-600 dark:text-blue-500 animate-pulse">.</span>
                </div>
                <span className="text-gray-500 dark:text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] -mt-1 ml-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    Monitor
                </span>
            </div>
        </div>
    );
};