# Закрытая выгрузка заявок (Supabase + Netlify)

## 1) SQL: создать таблицу `leads`

Выполните в Supabase SQL Editor:

```sql
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  date text not null,
  time text not null,
  players integer not null,
  phone text not null,
  birthday boolean not null default false,
  message text not null default '',
  consent boolean not null default false,
  source_url text not null default ''
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
```

## 2) Переменные окружения в Netlify

В Netlify -> Site settings -> Environment variables добавьте:

- `SUPABASE_URL` = URL вашего проекта Supabase
- `SUPABASE_SERVICE_ROLE_KEY` = service role key (не anon key)

## 3) Закрытие `/admin/*` только для вас

В `netlify.toml` уже добавлен Basic Auth:

```toml
[[headers]]
  for = "/admin/*"
  [headers.values]
    Basic-Auth = "admin:CHANGE_ME_STRONG_PASSWORD"
```

Перед деплоем обязательно замените `CHANGE_ME_STRONG_PASSWORD` на сильный пароль.

## 4) Как пользоваться выгрузкой

- Откройте: `/admin/leads`
- Выберите период: все / сегодня / 7 дней
- Нажмите:
  - `Скачать CSV`
  - `Скачать XLSX`

## 5) Поток данных

- Клиентская форма -> `/.netlify/functions/submit-lead` -> Supabase table `leads`
- Экспорт -> `/admin/export-leads?format=csv|xlsx&period=...` -> функция `export-leads`

