// app/api/cameras/route.js
import { google } from 'googleapis';
import { NextResponse } from 'next/server';
import path from 'path';

export async function GET() {
    try {
        const keyFilePath = path.join(process.cwd(), 'service-account-key.json');
        const auth = new google.auth.GoogleAuth({
            keyFile: keyFilePath,
            scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        const SPREADSHEET_ID = '1SXTL6GURxGvkkpFCTeWPT8FeCbFjdKR8m7RDUHzDLBo';
        const RANGE = "'Звіт по системам'!A1:ZZ500";

        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: SPREADSHEET_ID,
            range: RANGE,
        });

        const rows = response.data.values;
        if (!rows || !rows.length) return NextResponse.json({ error: 'No data found' }, { status: 404 });

        const headerRowIndex = rows.findIndex(r => r && r.includes('ID_Системи'));
        if (headerRowIndex === -1) return NextResponse.json({ error: 'Header row not found' }, { status: 500 });

        const headers = rows[headerRowIndex].map(h => h.trim());
        const sheetDataStartIdx = headers.findIndex(h => h.includes('Кількість внесених камер на аркуші'));

        // ОНОВЛЕНА функція пошуку (надійна, нечутлива до регістру)
        const getVal = (row, minIndex, keywords, exclude = []) => {
            const idx = headers.findIndex((h, i) => {
                if (i < minIndex) return false;
                const hLower = h.toLowerCase();

                // Перевіряємо наявність усіх ключових слів (case-insensitive)
                const hasKeywords = keywords.every(k => hLower.includes(k.toLowerCase()));
                // Перевіряємо відсутність виключень
                const hasExcludes = exclude.some(ex => hLower.includes(ex.toLowerCase()));

                return hasKeywords && !hasExcludes;
            });

            if (idx === -1) return 0;

            const val = row[idx];
            if (!val) return 0;
            if (typeof val === 'number') return val;

            // Чистимо значення від пробілів та %
            const clean = val.toString().replace(/\s/g, '').replace('%', '').replace(',', '.');
            return parseFloat(clean) || 0;
        };

        const idxRegion = headers.findIndex(h => h && h.includes('Регіон')) !== -1
            ? headers.findIndex(h => h && h.includes('Регіон'))
            : 2;

        const data = rows.slice(headerRowIndex + 1).map(row => {
            if (!row[idxRegion]) return null;

            return {
                region: row[idxRegion],

                // Block 1: Поточний стан (Звіт)
                block1: {
                    total: getVal(row, 0, ['Всього камер станом на'], ['Оглядових', 'номерних', 'обличь', 'іншим']),
                    analyticsPct: getVal(row, 0, ['% з аналітичними можливостям']),
                    overview: getVal(row, 0, ['Всього камер станом на', 'Оглядових']),
                    lpr: getVal(row, 0, ['Всього камер станом на', 'номерних знаків']),
                    face: getVal(row, 0, ['Всього камер станом на', 'обличь']),
                    other: getVal(row, 0, ['Всього камер станом на', 'іншим'])
                },

                // Block 3: Перспектива 2025 (План/Факт)
                block3: {
                    // Використовуємо масив ключів ['..', '..'] замість довгих речень для надійності
                    totalFact: getVal(row, 0, ['Встановлено камер за 2025', 'Всього']),
                    totalPlan: getVal(row, 0, ['Перпектива 2025', 'Всього']),
                    totalPct: 0, // Рахується на фронтенді

                    overviewFact: getVal(row, 0, ['Встановлено камер за 2025', 'Оглядових']),
                    overviewPlan: getVal(row, 0, ['Перпектива 2025', 'Оглядових']),

                    lprFact: getVal(row, 0, ['Встановлено камер за 2025', 'номерних знаків']),
                    lprPlan: getVal(row, 0, ['Перпектива 2025', 'номерних знаків']),

                    faceFact: getVal(row, 0, ['Встановлено камер за 2025', 'обличь']),
                    facePlan: getVal(row, 0, ['Перпектива 2025', 'обличь']),

                    otherFact: getVal(row, 0, ['Встановлено камер за 2025', 'іншим']),
                    otherPlan: getVal(row, 0, ['Перпектива 2025', 'іншим']),
                },

                // Block 4: Дані з Реєстру (Аркуш)
                block4: {
                    total: getVal(row, sheetDataStartIdx, ['Кількість внесених камер', 'всього']),
                    overview: getVal(row, sheetDataStartIdx, ['Оглядові', 'без функцій аналітики']),
                    lpr: getVal(row, sheetDataStartIdx, ['З функцією розпізнавання номерних знаків']),
                    face: getVal(row, sheetDataStartIdx, ['З функцією розпізнавання обличь']),
                    other: getVal(row, sheetDataStartIdx, ['З іншим аналітичним функціоналом'], ['З них,'])
                },

                // Block 5: Якість даних та Доступ
                block5: {
                    noCoords: getVal(row, 0, ['Кількість координат невнесених']),
                    noAzimuth: getVal(row, 0, ['Кількість азимутів невнесених']),

                    // Доступ (Статистика)
                    accessKA: getVal(row, 0, ['Кількість камер до яких має доступ КА']),

                    // Доступ (Реєстр) - Шукаємо ключову унікальну фразу
                    accessSheet: getVal(row, 0, ['зазначено про наявність доступу у КА']),

                    // Не визначено (Реєстр)
                    noAccessInfo: getVal(row, 0, ['незазначених відомостей про доступ'])
                },

                // Block 6: Технічний стан
                block6: {
                    working: getVal(row, 0, ['Кількість працюючих камер']),
                    tempNotWorking: getVal(row, 0, ['Тимчасово непрацюючих']),
                    destroyed: getVal(row, 0, ['Знищених']),
                    demolished: getVal(row, 0, ['Демонтованих']), // Виправлено typo "Демонтованихкамер"
                    outOfOrder: getVal(row, 0, ['Виведених з ладу']),
                    disconnected: getVal(row, 0, ['Відключених']),
                    unknown: getVal(row, 0, ['Не зазначено стан'])
                }
            };
        }).filter(item => item && item.region !== 'Разом' && (item.block1.total > 0 || item.block6.working > 0));

        return NextResponse.json(data);

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}