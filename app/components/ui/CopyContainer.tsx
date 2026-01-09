'use client';

import React, { useRef, useState, useMemo } from 'react';
import html2canvas from 'html2canvas-pro';
import { Copy, Check } from 'lucide-react';

interface CopyContainerProps {
    children: React.ReactNode;
    title: string;
    region?: string;
    date?: string;
    className?: string; // Для передачі класів розмітки (наприклад, col-span-2)
}

export const CopyContainer = ({ children, title, region, date, className = '' }: CopyContainerProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isCopied, setIsCopied] = useState(false);

    // Генеруємо унікальний ID для цього конкретного інстансу контейнера.
    // Використовуємо useMemo, щоб ID був стабільним між рендерами.
    const uniqueId = useMemo(() => `copy-container-${Math.random().toString(36).substr(2, 9)}`, []);

    const handleCopy = async () => {
        if (!containerRef.current) return;

        try {
            // Перевіряємо поточну тему
            const isDarkMode = document.documentElement.classList.contains('dark');

            // 2. Підготовка тексту (включаючи час)
            const now = new Date();
            const timeString = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
            const textToCopy = `КСВ статистика ${region || "Вся Україна"} ${date || now.toLocaleDateString()} ${timeString}\nБлок: ${title}`;

            // 1. Створення зображення
            const canvas = await html2canvas(containerRef.current, {
                useCORS: true,
                scale: 2, // Висока якість
                backgroundColor: null, // Прозорий фон
                onclone: (clonedDoc: Document) => {
                    // Якщо увімкнена темна тема, додаємо клас 'dark' до клону
                    if (isDarkMode) {
                        clonedDoc.documentElement.classList.add('dark');
                    }

                    // ВАЖЛИВО: Знаходимо саме НАШ контейнер в клоні по ID.
                    // Це виправляє баг, коли document.querySelector знаходив завжди перший блок.
                    const clonedContainer = clonedDoc.getElementById(uniqueId);

                    // Шукаємо заголовок СУВОРО всередині нашого контейнера
                    const hiddenHeader = clonedContainer?.querySelector('.copy-header-hidden') as HTMLElement;

                    if (hiddenHeader) {
                        // ПОВЕРТАЄМО ЕЛЕМЕНТ В ПОТІК (Він був position: absolute і десь далеко)
                        hiddenHeader.style.position = 'static';
                        hiddenHeader.style.top = 'auto';
                        hiddenHeader.style.left = 'auto';
                        hiddenHeader.style.width = '100%';
                        hiddenHeader.style.marginBottom = '16px';
                        hiddenHeader.style.paddingBottom = '12px';
                        hiddenHeader.style.borderBottom = '1px solid var(--border-card)';

                        // ЯВНО задаємо кольори (інлайн)
                        if (isDarkMode) {
                            hiddenHeader.style.backgroundColor = '#ffffff';
                            hiddenHeader.style.color = '#0f172a'; // slate-900
                        } else {
                            hiddenHeader.style.backgroundColor = '#0f172a'; // slate-900
                            hiddenHeader.style.color = '#ffffff';
                        }
                    }

                    // Прибираємо кнопку копіювання з картинки (теж тільки в нашому контейнері)
                    const copyBtn = clonedContainer?.querySelector('button[title="Копіювати як зображення"]') as HTMLElement;
                    if (copyBtn) copyBtn.style.display = 'none';
                }
            });

            // 3. Конвертація Canvas в Blob
            canvas.toBlob(async (blob) => {
                if (!blob) return;

                // 4. Запис в буфер обміну
                try {
                    const data = [
                        new ClipboardItem({
                            [blob.type]: blob,
                            'text/plain': new Blob([textToCopy], { type: 'text/plain' })
                        })
                    ];

                    await navigator.clipboard.write(data);

                } catch (err) {
                    console.warn('Multitype copy failed, fallback to image only', err);
                    const data = [new ClipboardItem({ [blob.type]: blob })];
                    await navigator.clipboard.write(data);
                }

                // Успіх
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);

            }, 'image/png');

        } catch (error) {
            console.error('Copy failed:', error);
        }
    };

    // Отримуємо поточний час (динамічно)
    const now = new Date();
    const renderTime = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });

    return (
        <div
            id={uniqueId} // ПРИСВОЮЄМО УНІКАЛЬНИЙ ID
            className={`group relative ${className}`}
            ref={containerRef}
        >
            {/* ПРИХОВАНИЙ ЗАГОЛОВОК (Off-screen technique) */}
            <div
                className="copy-header-hidden text-left p-4 rounded-t-xl mb-4"
                style={{
                    position: 'absolute',
                    top: '-9999px',
                    left: '-9999px',
                    width: '100%',
                    zIndex: -10
                }}
            >
                <h2 className="text-xl font-bold mb-1" style={{ color: 'inherit' }}>КСВ Статистика</h2>
                <div className="flex flex-wrap gap-4 text-sm" style={{ color: 'inherit', opacity: 0.9 }}>
                    <span><strong>Регіон:</strong> {region || "Вся Україна"}</span>
                    <span><strong>Дата:</strong> {date || now.toLocaleDateString()}</span>
                    <span><strong>Час:</strong> {renderTime}</span>
                </div>
            </div>

            {/* Кнопка "Copy" */}
            <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={handleCopy}
                    className="p-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-lg rounded-full border border-gray-200 dark:border-gray-700 hover:scale-110 active:scale-95 transition-all text-blue-600 dark:text-blue-400"
                    title="Копіювати як зображення"
                >
                    {isCopied ? <Check size={18} /> : <Copy size={18} />}
                </button>
            </div>

            {/* Вміст блоку */}
            {children}
        </div>
    );
};
