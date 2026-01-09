# Інструкція з розгортання в Docker

Ця інструкція допоможе вам запустити проект у Docker контейнері.

## Передумови

1.  Встановлений **Docker** на вашому комп'ютері.
2.  Файл **`service-account-key.json`** повинен знаходитись у кореневій папці проекту (дивіться розділ "Встановлення на новий ПК").

## Крок 1: Запуск через Docker Compose (Рекомендовано)

Найпростіший спосіб запустити проект — використати `docker-compose`.

1. Переконайтесь, що ви знаходитесь в кореневій папці проекту.
2. Виконайте команду:

```bash
docker-compose up -d --build
```
* `-d` — запуск у фоновому режимі (detached).
* `--build` — примусова перезбірка образу.

Після запуску перейдіть за адресою: [http://localhost:3000](http://localhost:3000)

---

## Альтернатива: Ручний запуск через Docker CLI

### Крок 1: Збірка образу (Build)

```bash
docker build -t ukraine-cctv-dashboard .
```

### Крок 2: Запуск контейнера (Run)

```bash
docker run -d -p 3000:3000 --name cctv-dashboard ukraine-cctv-dashboard
```

## Корисні команди

- **Зупинка:** `docker-compose down` (або `docker stop cctv-dashboard`)
- **Перегляд логів:** `docker-compose logs -f` (або `docker logs -f cctv-dashboard`)

---

## 💻 Встановлення на новий ПК

Оскільки файл ключів `service-account-key.json` містить секретні дані, він **не зберігається в Git**. Для налагодження роботи на новому комп'ютері виконайте наступні кроки:

### 1. Підготовка середовища
Встановіть необхідне ПЗ:
- [Git](https://git-scm.com/downloads)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### 2. Клонування репозиторію
Відкрийте термінал (PowerShell або CMD) і виконайте:
```bash
git clone <ваш-репозиторій>
cd ukraine-cctv-dashboard
```

### 3. Перенесення ключів (ВАЖЛИВО!)
Файл `service-account-key.json` необхідно скопіювати з робочого ПК вручну.
1. Візьміть файл `service-account-key.json` з існуючого робочого проекту.
2. Скопіюйте його в корінь папки `ukraine-cctv-dashboard` на новому ПК.
   > ⚠️ Без цього файлу дашборд не зможе отримувати дані!

### 4. Запуск
```bash
docker-compose up -d --build
```
Після цього відкрийте [http://localhost:3000](http://localhost:3000).

