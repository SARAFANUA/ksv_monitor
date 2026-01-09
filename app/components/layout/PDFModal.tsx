
import { Download, FileText, X } from 'lucide-react';

export const PDFModal = ({ isOpen, onClose, pdfOrientation, setPdfOrientation, generatePDF }: any) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-200 flex items-center justify-center p-4 transition-all">
            <div className="rounded-2xl shadow-2xl max-w-sm w-full p-6 relative animate-in zoom-in-95 duration-200 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>

                <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--fg-card)' }}>Експорт в PDF</h3>
                <p className="text-sm mb-6" style={{ color: 'var(--fg-muted)' }}>Оберіть формат сторінки.</p>

                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => setPdfOrientation('l')}
                        className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${pdfOrientation === 'l' ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300 text-gray-600'}`}
                    >
                        <FileText className="rotate-90" size={32} />
                        <span className="font-semibold text-sm">Альбомна</span>
                    </button>

                    <button
                        onClick={() => setPdfOrientation('p')}
                        className={`flex-1 p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${pdfOrientation === 'p' ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300 text-gray-600'}`}
                    >
                        <FileText size={32} />
                        <span className="font-semibold text-sm">Книжкова</span>
                    </button>
                </div>

                <button
                    onClick={generatePDF}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
                >
                    <Download size={20} />
                    Завантажити файл
                </button>
            </div>
        </div>
    );
};
