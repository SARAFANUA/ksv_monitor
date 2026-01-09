# КСВ.Analytics — Оперативний дашборд

Інтерактивна платформа для моніторингу та статистичного аналізу систем відеоспостереження (СВ) України. Забезпечує візуалізацію даних щодо кількості камер, їх технічного стану, аналітичних функцій та динаміки впровадження.

![Dashboard Preview](public/dashboard-preview.png)

## 🚀 Основні можливості

*   **📊 Комплексна статистика**:
    *   Поточний стан (Загальна кількість, % аналітики).
    *   Динаміка впровадження 2025 (План/Факт).
    *   Технічний стан (Працюють/Не працюють/Знищені).
*   **🌓 Адаптивна тема**: Підтримка світлої та темної теми з автоматичним перемиканням графіків.
*   **📄 PDF Експорт**: Генерація високоякісних звітів одним кліком (HTML2Canvas + jsPDF) з підтримкою альбомної орієнтації.
*   **🔍 Фільтрація**: Перегляд статистики в розрізі "Вся Україна" або окремих регіонів.
*   **💡 Деталізація**: Інтерактивні підказки (тултіпи) та довідкова інформація при наведенні.

## 🛠 Технологічний стек

*   **Framework**: [Next.js 14+](https://nextjs.org/) (App Router, Server Actions)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (з використанням CSS змінних для теми)
*   **Charts**: [Recharts](https://recharts.org/) (адаптовані під темну тему)
*   **Data Source**: Google Sheets API
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Containerization**: Docker & Docker Compose

## 📦 Встановлення та запуск

### Попередні вимоги
1.  **Node.js 18+**
2.  Файл **`service-account-key.json`** (Google Cloud Service Account) у корені проєкту.

### Локальний запуск (Development)

1.  Клонуйте репозиторій:
    ```bash
    git clone <repository_url>
    cd ukraine-cctv-dashboard
    ```

2.  Встановіть залежності:
    ```bash
    npm install
    ```

3.  Запустіть dev-сервер:
    ```bash
    npm run dev
    ```

4.  Відкрийте [http://localhost:3000](http://localhost:3000).

---

### 🐳 Запуск через Docker (Production)

Найпростіший спосіб запустити проєкт у продакшн середовищі.

#### Варіант 1: Docker Compose (Рекомендовано)

```bash
docker-compose up -d --build
```
Додаток буде доступний за адресою [http://localhost:3000](http://localhost:3000).

#### Варіант 2: Manual Docker Build

Збірка образу:
```bash
docker build -t ukraine-cctv-dashboard .
```

Запуск контейнера:
```bash
docker run -d -p 3000:3000 --name cctv-dashboard ukraine-cctv-dashboard
```

## 📂 Структура проєкту

```
app/
├── api/             # API Routes (Next.js)
│   └── cameras/     # Ендпоінт для отримання даних з Google Sheets
├── components/      # React компоненти
│   ├── blocks/      # Основні блоки дашборду (Charts, Stats)
│   ├── layout/      # Header, Modal, Layout wrappers
│   └── ui/          # Базові UI елементи (Logo, StatBox, Tooltips)
├── globals.css      # Глобальні стилі та CSS змінні теми
└── page.tsx         # Головна сторінка (Dashboard Logic)
```

## 📝 Ліцензія

Цей проєкт є приватною власністю. Розповсюдження без дозволу заборонено.
