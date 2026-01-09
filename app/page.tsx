// app/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas-pro';
import jsPDF from 'jspdf';
import { FileText } from 'lucide-react';

import { Header } from './components/layout/Header';
import { PDFModal } from './components/layout/PDFModal';
import { Block1_CurrentState } from './components/blocks/Block1_CurrentState';
import { Block2_Dynamics } from './components/blocks/Block2_Dynamics';
import { Block3_TechState } from './components/blocks/Block3_TechState';
import { Block4_DataQuality } from './components/blocks/Block4_DataQuality';
import { Block5_Discrepancies } from './components/blocks/Block5_Discrepancies';
import { CopyContainer } from './components/ui/CopyContainer';
import { RotateCcw } from 'lucide-react'; // Import Refresh Icon for manual trigger (passed to Header if needed)


export default function Dashboard() {
  const [rawData, setRawData] = useState<any[]>([]);
  const [data, setData] = useState<any>(null);
  const [selectedRegion, setSelectedRegion] = useState('Вся Україна');
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfOrientation, setPdfOrientation] = useState<'p' | 'l'>('l');
  const [isPortraitCapture, setIsPortraitCapture] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const dashboardRef = useRef<HTMLDivElement>(null);

  // --- ФУНКЦІЯ ПІДРАХУНКУ ЗАГАЛЬНИХ ДАНИХ (Агрегація) ---
  const calculateTotal = (items: any[]) => {
    if (!items || items.length === 0) return null;

    const total: any = {
      region: 'Вся Україна',
      block1: { total: 0, analyticsPct: 0, overview: 0, lpr: 0, face: 0, other: 0 },
      block3: {
        totalFact: 0, totalPlan: 0, totalPct: 0,
        overviewFact: 0, overviewPlan: 0,
        lprFact: 0, lprPlan: 0,
        faceFact: 0, facePlan: 0,
        otherFact: 0, otherPlan: 0
      },
      block4: { total: 0, overview: 0, lpr: 0, face: 0, other: 0 },
      block5: { noCoords: 0, noAzimuth: 0, accessKA: 0, accessSheet: 0, noAccessInfo: 0 },
      block6: { working: 0, tempNotWorking: 0, destroyed: 0, demolished: 0, outOfOrder: 0, disconnected: 0, unknown: 0 }
    };

    items.forEach(item => {
      // Block 1
      total.block1.total += item.block1.total || 0;
      total.block1.overview += item.block1.overview || 0;
      total.block1.lpr += item.block1.lpr || 0;
      total.block1.face += item.block1.face || 0;
      total.block1.other += item.block1.other || 0;

      // Block 3
      total.block3.totalFact += item.block3.totalFact || 0;
      total.block3.totalPlan += item.block3.totalPlan || 0;
      total.block3.overviewFact += item.block3.overviewFact || 0;
      total.block3.overviewPlan += item.block3.overviewPlan || 0;
      total.block3.lprFact += item.block3.lprFact || 0;
      total.block3.lprPlan += item.block3.lprPlan || 0;
      total.block3.faceFact += item.block3.faceFact || 0;
      total.block3.facePlan += item.block3.facePlan || 0;
      total.block3.otherFact += item.block3.otherFact || 0;
      total.block3.otherPlan += item.block3.otherPlan || 0;

      // Block 4
      total.block4.total += item.block4.total || 0;
      total.block4.overview += item.block4.overview || 0;
      total.block4.lpr += item.block4.lpr || 0;
      total.block4.face += item.block4.face || 0;
      total.block4.other += item.block4.other || 0;

      // Block 5
      total.block5.noCoords += item.block5.noCoords || 0;
      total.block5.noAzimuth += item.block5.noAzimuth || 0;
      total.block5.accessKA += item.block5.accessKA || 0;
      total.block5.accessSheet += item.block5.accessSheet || 0;
      total.block5.noAccessInfo += item.block5.noAccessInfo || 0;

      // Block 6
      total.block6.working += item.block6.working || 0;
      total.block6.tempNotWorking += item.block6.tempNotWorking || 0;
      total.block6.destroyed += item.block6.destroyed || 0;
      total.block6.demolished += item.block6.demolished || 0;
      total.block6.outOfOrder += item.block6.outOfOrder || 0;
      total.block6.disconnected += item.block6.disconnected || 0;
      total.block6.unknown += item.block6.unknown || 0;
    });

    // Розрахунок відсотків для агрегованих даних
    if (total.block1.total > 0) {
      total.block1.analyticsPct = ((total.block1.lpr + total.block1.face + total.block1.other) / total.block1.total) * 100;
    }

    if (total.block3.totalPlan > 0) {
      total.block3.totalPct = (total.block3.totalFact / total.block3.totalPlan) * 100;
    }

    return total;
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // --- DATA FETCHING ---
  const [lastUpdated, setLastUpdated] = useState('');

  // --- DATA FETCHING & CACHING ---
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cameras');
      const json = await response.json();

      const processedData = json.map((item: any) => {
        if (item.block3 && item.block3.totalPlan > 0) {
          item.block3.totalPct = (item.block3.totalFact / item.block3.totalPlan) * 100;
        } else if (item.block3) {
          item.block3.totalPct = 0;
        }
        return item;
      });

      setRawData(processedData);

      const now = new Date();
      const timeString = now.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
      setLastUpdated(timeString);

      // Save to cache
      localStorage.setItem('dashboardData', JSON.stringify({
        data: processedData,
        timestamp: timeString,
        date: new Date().toISOString() // Optional: for expiration logic
      }));

      const allUkraine = processedData.find((r: any) => r.region === 'Вся Україна');
      if (allUkraine) {
        setData(allUkraine);
      } else {
        setData(calculateTotal(processedData));
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const today = new Date();
    setCurrentDate(today.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' }));

    // Try to load from cache first
    const cached = localStorage.getItem('dashboardData');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.data) {
          console.log('Loaded data from cache');
          setRawData(parsed.data);
          setLastUpdated(parsed.timestamp || '');

          const allUkraine = parsed.data.find((r: any) => r.region === 'Вся Україна');
          if (allUkraine) {
            setData(allUkraine);
          } else {
            // Need to recalculate total if using cached rawData
            // But wait, calculateTotal depends on closure? No, it's defined above.
            // We can use it.
            // To be safe, we'll set rawData then define data.
            // But calculateTotal is defined in component scope.
          }
          // We set Data AFTER rawData is set?
          // Actually, calculateTotal logic is pure function inside component
          const computedTotal = allUkraine || calculateTotal(parsed.data);
          setData(computedTotal);

          setLoading(false);
          return; // Use cache, don't fetch immediately
        }
      } catch (e) {
        console.error('Cache parse error', e);
      }
    }

    // If no cache or error, fetch
    fetchData();
  }, []); // eslint-disable-next-line react-hooks/exhaustive-deps

  const handleRefresh = () => {
    fetchData();
  };

  // --- REGION CHANGE ---
  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const regionName = e.target.value;
    setSelectedRegion(regionName);

    if (regionName === 'Вся Україна') {
      const allUkraine = rawData.find(r => r.region === 'Вся Україна');
      if (allUkraine) {
        setData(allUkraine);
      } else {
        setData(calculateTotal(rawData));
      }
    } else {
      const regionData = rawData.find(r => r.region === regionName);
      if (regionData) setData(regionData);
    }
  };

  // --- PDF GENERATION ---
  const handlePDF = async () => {
    if (!dashboardRef.current) return;

    setShowPdfModal(false);
    setIsGeneratingPdf(true);

    if (pdfOrientation === 'p') {
      setIsPortraitCapture(true);
    } else {
      setIsPortraitCapture(false);
    }

    setTimeout(async () => {
      try {
        const element = dashboardRef.current;
        if (!element) return;

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f3f4f6',
          windowWidth: pdfOrientation === 'l' ? 1920 : 1200
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: pdfOrientation === 'l' ? 'landscape' : 'portrait',
          unit: 'mm',
          format: 'a4'
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        let finalWidth = pdfWidth;
        let finalHeight = imgHeight;
        let yOffset = 0;

        if (imgHeight > pdfHeight) {
          const ratio = pdfHeight / imgHeight;
          finalWidth = pdfWidth * ratio;
          finalHeight = pdfHeight;
          yOffset = 0;
        } else {
          yOffset = (pdfHeight - imgHeight) / 2;
        }

        pdf.addImage(imgData, 'PNG', (pdfWidth - finalWidth) / 2, yOffset, finalWidth, finalHeight);

        const regionSlug = selectedRegion.replace(/\s+/g, '_');
        const filename = `КСВ_оперативний_звіт_(${regionSlug})_${currentDate}.pdf`;

        pdf.save(filename);

      } catch (err) {
        console.error('PDF Generation failed:', err);
        alert('Помилка при створенні PDF. Спробуйте ще раз.');
      } finally {
        setIsGeneratingPdf(false);
        setIsPortraitCapture(false);
      }
    }, 800);
  };

  if (loading) return <div className="p-10 text-center">Завантаження даних...</div>;

  return (
    <div className="min-h-screen p-4 font-sans transition-colors duration-300" style={{ backgroundColor: 'var(--bg-body)', color: 'var(--fg-body)' }}>

      {/* === LOADING OVERLAY === */}
      {isGeneratingPdf && (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white/60 dark:bg-black/60 backdrop-blur-md transition-all duration-500">
          <div className="p-8 rounded-2xl shadow-2xl border flex flex-col items-center gap-6 animate-in zoom-in-95 fade-in duration-300" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-card)' }}>
            <div className="relative">
              <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center animate-pulse">
                <FileText size={28} className="text-blue-600" />
              </div>
            </div>

            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold" style={{ color: 'var(--fg-card)' }}>Формування PDF звіту</h3>
              <p className="text-sm max-w-[200px]" style={{ color: 'var(--fg-muted)' }}>
                Будь ласка, зачекайте. Ми адаптуємо макет під формат сторінки...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* === DASHBOARD CONTENT === */}
      <div
        ref={dashboardRef}
        className={`p-2 md:p-4 transition-opacity duration-300 ${isGeneratingPdf ? 'pointer-events-none' : ''}`}
      >
        <Header
          selectedRegionName={selectedRegion}
          currentDate={currentDate}
          rawData={rawData}
          handleRegionChange={handleRegionChange}
          onPdfClick={() => setShowPdfModal(true)}
          toggleTheme={toggleTheme}
          theme={theme}
          onRefresh={handleRefresh}
          lastUpdated={lastUpdated}
        />

        <div className="flex flex-col gap-6">
          {/* ROW 1 */}
          <div className={`grid gap-6 ${isPortraitCapture ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"}`}>
            <CopyContainer title="1. Поточний стан" region={selectedRegion} date={currentDate} className="col-span-1">
              <Block1_CurrentState data={data} theme={theme} />
            </CopyContainer>

            <CopyContainer title="2. Перспектива 2025" region={selectedRegion} date={currentDate} className="col-span-1">
              <Block2_Dynamics data={data} theme={theme} />
            </CopyContainer>
          </div>

          {/* ROW 2 */}
          <div className={`grid gap-6 ${isPortraitCapture ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-3"}`}>
            <CopyContainer title="3. Технічний стан" region={selectedRegion} date={currentDate} className="col-span-1">
              <Block3_TechState data={data} />
            </CopyContainer>

            <CopyContainer title="4. Якість даних" region={selectedRegion} date={currentDate} className="col-span-1">
              <Block4_DataQuality data={data} />
            </CopyContainer>

            <CopyContainer title="5. Розбіжності" region={selectedRegion} date={currentDate} className="col-span-1">
              <Block5_Discrepancies data={data} />
            </CopyContainer>
          </div>
        </div>
      </div>

      {/* PDF MODAL */}
      <PDFModal
        isOpen={showPdfModal}
        onClose={() => setShowPdfModal(false)}
        pdfOrientation={pdfOrientation}
        setPdfOrientation={setPdfOrientation}
        generatePDF={handlePDF}
      />

    </div>
  );
}