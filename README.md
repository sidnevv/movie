# MovieFinder

Простое React-приложение для поиска фильмов с использованием OMDb API. Поддерживает поиск, пагинацию и подгрузку дополнительных результатов (Load More).

## 🚀 Возможности

- 🔎 Поиск фильмов по названию
- 📄 Пагинация через page API
- ➕ Подгрузка результатов (Load More)
- ⚡ Debounce ввода поиска
- 🧠 Кэширование результатов в состоянии React
- ❌ Обработка ошибок API
- ⏳ Skeleton loading

## 🛠️ Технологии

- React 18+
- TypeScript
- Vite
- TailwindCSS
- OMDb API
- Custom hooks (useFetch, useDebounce)

## 📦 Установка

```bash
git clone <repo-url>
cd movie-finder
npm install
```
## ▶️ Запуск проекта

```bash
npm run dev
```

## 🔑 Настройка API ключа

Проект использует OMDb API.

Создай ```.env``` файл в корне проекта:

```env
VITE_API_KEY=your_api_key_here
```
Получить ключ можно здесь:
https://www.omdbapi.com/apikey.aspx

## 📡 Как работает поиск

1. Пользователь вводит текст в поле поиска
2. Ввод проходит через debounce (500ms)
3. Обновляется состояние search
4. Формируется URL:
```
https://www.omdbapi.com/?apikey=KEY&s=QUERY&page=PAGE
```
5. useFetch выполняет запрос
6. Данные отображаются в списке фильмов

## 📄 Пагинация (Load More)

- При первом поиске загружается page=1
- При нажатии Load More увеличивается page
- Новые фильмы добавляются в уже загруженный массив
- Старые результаты сохраняются

## ⚙️ API

Используется OMDb API:

```
GET https://www.omdbapi.com/?apikey=KEY&s=QUERY&page=PAGE
```
Ответ:

```json
{
  "Search": [
    {
      "Title": "Batman",
      "Year": "1989",
      "imdbID": "tt0096895",
      "Type": "movie",
      "Poster": "..."
    }
  ],
  "totalResults": "123",
  "Response": "True"
}
```
## ⚠️ Особенности реализации
- Запрос отменяется через AbortController
- null URL означает "не выполнять запрос"
- состояние списка фильмов хранится в React state
- используется append логика для Load More
## 🧪 Возможные улучшения
- infinite scroll вместо кнопки Load More
- React Query / RTK Query вместо useFetch
- кэширование страниц
- фильтры по типу (movie / series)
- переход в детальную страницу фильма
## 📄 Лицензия
MIT