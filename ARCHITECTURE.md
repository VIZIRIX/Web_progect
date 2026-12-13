# Архитектура проекта — Бронювання переговорних кімнат

Проект: внутрішній сервіс компанії для бронювання переговорних кімнат.
Стек: Node.js + Express + Prisma + PostgreSQL (сервер); Vite + vanilla JS + CSS (клієнт).

---

## 1. Сервер (`server/`)

Огляд слоїв: `index.ts` → `app.ts` (сбірка) → `routes/` → `services/` → `validators/` + `utils/` → `db.ts` (Prisma). Отповіді — `api/response.ts` (`sendSuccess`: `{status: 'success', ...data}`); помилки — `api/errors.ts` (`AppError` + `errorHandler`, RFC 9457 problem+json).

### 1.1 Файл → відповідальність (server/src)

**Запуск та сбірка**
- `index.ts` — запуск сервера: `createApp()` + `app.listen(PORT)`.
- `app.ts` — сбірка Express-додатку: `helmet`, `express-rate-limit` (100 за 15 min), `cors` (один origin), `json` (1 мб), middleware (`requestId`, `logger`); монтування роутерів: `/api` (auth), `/api/bookings`, `/api/me/notifications`, `/api/rooms`, `/api/settings`, `/api/departments`, `/api/users`; `GET /api/health`; глобальний `errorHandler`.
- `db.ts` — единий `PrismaClient` (обов'язковий доступ через нього).

**API layer**
- `api/response.ts` — уніфікована відповідь `sendSuccess(res, status, data)`.
- `api/errors.ts` — `AppError` (message, status, title) + `errorHandler`: AppError → problem+json з `detail`; інші помилки → 500 problem+json (без стектрейсів).

**Middleware**
- `middleware/auth.middleware.ts` — `USER_ROLES` (employee/office_manager/admin), `verifyToken` (JWT, перевіряє користувача у БД), `requireRole(...)`, `isManager` (office_manager + admin).
- `middleware/logger.middleware.ts` — логування кожного запиту (Winston).
- `middleware/requestId.middleware.ts` — генерація requestId.

**Routes (thin, без логіки)**
- `routes/auth.routes.ts` — `POST /register`, `POST /login`.
- `routes/booking.routes.ts` — `GET /users`, `GET /` (employee — лише свої; office_manager/admin — усі; фільтри/сортування), `POST /` (створення бронювання), `PATCH /:id` (перенос — own або office_manager/admin), `DELETE /:id` (скасування — own або office_manager/admin), `POST /:id/cancel` (скасування — own або office_manager/admin, із сповіщеннями).
- `routes/room.routes.ts` — `GET /equipment`, `GET /management` (окрім блокованих, office_manager/admin), `GET /available` (пошук: startTime/endTime, capacity, equipmentIds), `GET /utilization` (звіт завантаженості — office_manager/admin), `POST /`, `PATCH /:id` (керування), `PATCH /:id/block` (блокування — office_manager/admin), `PATCH /equipment/:id`; `DELETE /:id` видаляє кімнату, якщо вона не має бронювань, і прибирає зв’язки обладнання.
- `routes/settings.routes.ts` — `GET /`, `PUT /` (тільки admin).
- `routes/department.routes.ts` — `GET /departments`, `POST /departments`, `PATCH /departments/:id`, `DELETE /departments/:id` (тільки admin).
- `routes/user.routes.ts` — `GET /users` (admin), `PATCH /users/:id/role` (admin).
- `routes/notification.routes.ts` — `GET /me/notifications`, `PATCH /me/notifications/:id/read` (власник).

**Services (бізнес-логіка, транзакції, блокування)**
- `services/booking.service.ts` — `createBooking` (транзакція + advisory-lock кімнати + перевірка перетину по індексу + перевірка робочих годин/макс-тривалості + розкриття повторів → окремі записи на дати), `rescheduleBooking` (own), `cancelBooking` (own/manager + фетч імені того, хто скасував), `listBookings`, `listUsers`.
- `services/room.service.ts` — CRUD кімнат + обладнання (козиркові помилки P2002/P2025 → 409/404), блокування (`setRoomBlocked`), `getAvailableRooms` (фільтри: isBlocked, capacity, equipment — M:M по `equipmentIds`), `listRoomsForManagement`.
- `services/department.service.ts` — `listDepartments`, `createDepartment`, `updateDepartment`, `deleteDepartment` (409, якщо є користувачі).
- `services/user.service.ts` — `listUsersForManagement`, `setUserRole`.
- `services/report.service.ts` — `getRoomUtilization`: для кожної кімнати — `totalBookings`, `busyMs` (перетин з [from,to]), `freeMs`, `utilizationPercent`; сортування за завантаженням.
- `services/settings.service.ts` — `getSettings`/`updateSettings` (робочі години, макс тривалість).
- `services/notification.service.ts` — `notifyBookingCancelled` (детальне повідомлення: тема + комната + дата + хто скасував), `listNotifications`, `markAsRead`.
- `services/auth.service.ts` — `registerUser`/`loginUser` (bcrypt).

**Validators (валідація → AppError)**
- `validators/booking.validators.ts` — створення/перенос/список (парсинг ISO дат, рекурсія 2–52, ідентифікатори кімнат/учасників).
- `validators/room.validators.ts` — `isEquipmentIdArray`, `equipmentExists`, парсинг id, створення/оновлення кімнати (`equipmentIds`), `validateRoomBlockInput`, `parseAvailableRoomsQuery` (startTime/endTime/capacity/equipmentIds).
- `validators/department.validators.ts`, `validators/user.validators.ts` — CRUD відділів, ролі (`USER_ROLES`).
- `validators/report.validators.ts` — парсинг `from`/`to` для `/utilization`.
- `validators/settings.validators.ts` — `workStart`/`workEnd` (шаблон HH:MM, workEnd > workStart), `maxBookingHours` 1–12.
- `validators/auth.validators.ts` — реєстрація (name, email, bcrypt-пароль, departmentId) / вхід.
- `validators/notification.validators.ts` — id увідомлення та фільтри.

**Utils**
- `utils/booking.utils.ts` — `validateBookingTime(start, end, settings)`: один день, в робочих годинах (Europe/Kyiv), тривалість ≤ maxBookingHours; повертає повідомлення про помилку.
- `utils/logger.ts` — winston логер (формат `[LEVEL] message {fields}`).

**Контролери**
- `controllers/auth.controller.ts` — `register` (201, userId), `login` (200, token + user: id/name/email/role).

### 1.2 Ключові потоки (сервер)

`createBooking` (транзакція):
1. `pg_advisory_xact_lock(namespace, roomId)` — блокує комнату на транзакцію.
2. Перевірка `isBlocked` (409) — блоковані кімнати не бронюються.
3. Перевірка, що учасники існують.
4. Для кожного оберту серії (`toWeekOffset(start, i)` — i-й тиждень):
   - `validateBookingTime` (робочі години Київ + макс тривалість).
   - Перетин: `findFirst` по `roomId AND startTime < occurrenceEnd AND endTime > occurrenceStart` (перетин = 409).
   - Створення запису + посилання на учасників.
5. Повторюване бронювання → окремі записи на кожну дату (це дозволяє скасовувати по одній зустрічі).

`getAvailableRooms(start, end, {capacity, equipmentIds})` — кімнати з `isBlocked: false`, без перетинних бронювань у діапазоні, за місткістю (`capacity >= N`) та обладнанням (через M:M `some`).

`report.service.getRoomUtilization({from, to})` — для кожної кімнати: `bookings where roomId AND startTime < to AND endTime > from`, сумує `min(endTime, to) - max(startTime, from)` (перетин із діапазону) → `busyMs`, `freeMs = span - busyMs`, `utilizationPercent`.

---

## 2. Клієнт (`client/`)

Сторінки (Vite multi-page, побудовані в `dist/`):

| Сторінка | URL (відносно серверу) | Кому доступ | Призначення |
|---|---|---|---|
| `index.html` | `/` | всі | Вход (login/register) |
| `calendar/booking.html` | `/calendar/booking.html` | співробітник + менеджер/адмін | Календар (місячна сітка) + список бронювань за днем |
| `booking/booking.html` | `/booking/booking.html` | співробітник | Пошук вільної кімнати + форма бронювання |
| `manager/manager.html` | `/manager/manager.html` | office_manager/admin | Кімнати (CRUD + блокування), звіт завантаженості |
| `admin/admin.html` | `/admin/admin.html` | admin | Відділи, сотрудники та ролі, налаштування системи |

### 2.1 Файл → відповідальність (client/src)

**API**
- `api/client.js` — fetch-клієнт: `apiGet/Post/Patch/Delete/Put` (з `Authorization: Bearer` з localStorage), `logout()` на 401/403 (перехід на `/`).

**Утиліти**
- `lib/time.js` — `getLocalDate()`, `getBookingDateTime()` (ISO для сервера), `getDateKey()` (YYYY-MM-DD), `getDateInputValue()`, `getTimeInputValue()`, `getLocalDateTime()` (валідація дати+часу).

**Загальні**
- `app/auth.js` — вхід (POST `/api/login`, localStorage: token + user).
- `app/expandable-list.js` — спільний компонент: список з пошуком по імені (`filterFn`) + «Показати ещё (N)»/«Згорнути».

**Календар (`app/calendar/`)**
- `app.js` — entry: init модулів, посилання «Кабінет офіс-менеджера»/«Адміністрування» в хедері (залежно від ролі).
- `shared.js` — спільний стан (`currentDate`, `allBookings`) + DOM-геттери + `user`/`currentUserId`/`currentUserRole` з localStorage.
- `load-bookings.js` — завантаження бронювань (GET `/api/bookings?from&to` — місяць), `buildBookingsByDay`, `renderCurrentView`.
- `render-calendar.js` — місячна сітка (підрахунок бронювань на день, «сьогодня», день з бронюваннями — `showDayBookings`).
- `day-view.js` — `createBookingCard` (титул, час, комната, організатор + кнопки переносу/скасування), `showDayBookings` — заповнення списку за днем.
- `reschedule.js` — форма переносу (PATCH `/api/bookings/:id`, перемикає календар на місяць нової дати).
- `cancel.js` — скасування (DELETE `/api/bookings/:id` + перезавантаження списку).
- `month-nav.js` — навігація по місяцях.
- `notifications.js` — панель увідомлень: `loadNotifications` (GET `/api/me/notifications?limit=50`), `renderNotifications`, `markAsRead` (PATCH `/api/me/notifications/:id/read`), бейдж кількості, панель видима з момента завантаження (увідомлення дивним чином без натискання).

**Бронювання (`app/booking/`)**
- `app.js` — entry: gate на роль (всі на сторінку, кнопка пошуку), ініціалізація модулів.
- `search.js` — пошук: `handleSearchSubmit` (GET `/api/rooms/available?startTime&endTime&capacity&equipmentIds`), `renderRooms` (з кнопкою «Выбрати комнату»), `selectRoom`, `clearSelectedRoom`, валідація дати/часу.
- `booking-form.js` — форма: тема, учасники, повторювання (чекбокс + кількість 2–52), `handleBookingFormSubmit` (POST `/api/bookings`, перенаправлення на календар).
- `equipment.js` — `loadEquipment` (GET `/api/rooms/equipment`, чекбокси).
- `participants.js` — `loadUsers` (GET `/api/bookings/users` — з відділами), `getSelectedParticipants`.
- `shared.js` — стан форми.

**Менеджер (`app/manager/manager.js`)**
- `loadRooms` — GET `/api/rooms/management` → `createExpandableList` (2 видими, «Показати ещё», пошук по названі) → `createRoomCard` (з формою редагування, кнопками блокування).
- Форма створення комнати: POST `/api/rooms`.
- `loadEquipment`, `loadUtilization` — GET `/api/rooms/utilization?from&to` (період + оновлення) → таблиця (зайнятий/вільний/% + бар).

**Адмін (`app/admin/admin.js`)**
- `loadDepartments` — GET `/api/departments` → `createExpandableList` (6 видими) → карточки (редагувати/скасувати/видалити) + форма додавання.
- `loadUsers` — GET `/api/users` → таблиця (10 видими, пошук по імені/пошті, селект ролі + «Зберегти» → PATCH `/api/users/:id/role`).
- `loadSettings` — GET `/api/settings`; форма (робочі години, макс тривалість → PUT `/api/settings`).

**Стилі (`styles/`)**
- `shared.css` — токени + базові кнопки/поля/статуси (import усіх стилів сторінок).
- `calendar.css` — календар: хедер, місячна сітка, бронювання, увідомлення, навігація, адаптація.
- `booking.css` — страница бронювання (пошук, карточки кімнат, форма).
- `auth.css` — страница входу.
- `manager.css` — страница менеджера (кімнати, звіт).
- `admin.css` — страница адміністратора (відділи, користувачі, налаштування).

### 2.2 HTML (сторінки)
- `index.html`, `calendar/booking.html` (в хедері кнопка «Забронировати» по центру, колокольчик поруч, місце для `manager-nav`), `booking/booking.html`, `manager/manager.html`, `admin/admin.html`.

---

## 3. База даних (Prisma, PostgreSQL)

### 3.1 Моделі (`server/prisma/schema.prisma`)
- `Department` (id, name*) — `User[]`.
- `User` (id, name*, email* UNIQUE, passwordHash*, role: employee/office_manager/admin, departmentId*) — `Booking[]`, `BookingParticipant[]`, `Notification[]`.
- `Equipment` (id, name* UNIQUE).
- `Room` (id, name* UNIQUE, capacity*, isBlocked) — M:M `Equipment` (`RoomEquipment`), `Booking[]`.
- `RoomEquipment` (roomId, equipmentId, PK) — проміжна таблиця.
- `Booking` (id, title*, startTime*, endTime*, isRecurring, seriesId?, roomId*, userId*) — M:M `BookingParticipant`, `@@index([roomId, startTime, endTime])`.
- `BookingParticipant` (bookingId, userId, PK).
- `Notification` (id, userId*, type, message*, bookingId?, isRead, createdAt) — `@@index([userId, createdAt])`.
- `SystemSettings` (id=1, workStart "08:00", workEnd "20:00", maxBookingHours 4).

### 3.2 `server/prisma/seed.ts`
Демо-дані: **12 відділів** (Administration, IT Department, Accounting, HR, Marketing, Sales, Legal, Logistics, Production, Technical Department, Customer Support, Analytics), **1 admin** (`admin@example.com`, `Superadmin123!`), **4 office_manager** (`manager1–4@example.com`, `Manager123!`), **95 employees** (`employee001–095@example.com`, `Employee123!`) → **100 користувачів**, **25 кімнат** (`Meeting Room 1–25`, capacity 4–12), **1500 бронювань** (60 робочих дій × 25 кімнат; перші 5 кімнат — повторювані).

---

## 4. API (`docs/openapi.yaml`)

Усі ендпоінти з описами: `/api/auth` (register, login), `/api/bookings` (+`/users`, `/:id`, `/:id/cancel`), `/api/me/notifications` (+`/:id/read`), `/api/rooms` (+`/equipment`, `/management`, `/available`, `/utilization`, `/:id`, `/:id/block`, `/equipment/:id`), `/api/settings`, `/api/departments` (+`/:id`), `/api/users` (+`/:id/role`). Ролі: employee — booking CRUD own + rooms/available + notifications own; office_manager/admin — все крім settings (тільки admin).

---

## 5. Масштаб та декомпозиція (25/12/100/1500)

- **Кімнати** (25): сторінка офіс-менеджера — список за дефолтом по 2, «Показати ещё (23)» + пошук по названі.
- **Відділи** (12): сторінка адміністратора — 6 видими.
- **Сотрудники** (100): сторінка адміністратора — 10 видими + пошук (ім'я/пошта).
- **Звіт завантаженості** (до 25 рядків): 8 видими.
- **Пошук кімнат** (`/api/rooms/available`): 25 відповідей, без додаткової пагінації (скасування виходить на інші сторінки — поточно через DELETE, для офіс-менеджера/адміна).
- **Календар (співробітник)**: місячна сітка + список бронювань за днем (кнопки «Перенести»/«Отменить бронирование» — own/manager).

---

## 6. Де документація та артефакти

- `docs/project-context.md` — контекст задачі: ТЗ, зв'язок з курсовою (`docs/task-form.md`), архітектура, стан проекту, команди запуску.
- `docs/task-form.md` — бланк завдання курсової («ДОДАТОК D» — цифрова копія PDF, що модель не читає).
- `docs/openapi.yaml` — специфікація API.
- `docs/adr/*.md` — архітектурні рішення (ADR): 001-008.

---

## 7. Команди розробки та перевірок

```bash
pnpm install
pnpm --filter web-project-server prisma generate
pnpm --filter web-project-server prisma migrate dev
pnpm --filter web-project-server seed

pnpm dev:server     # сервер: tsx watch src/index.ts
pnpm dev:client     # клієнт: vite

pnpm check:server   # tsc --noEmit (зелений)
pnpm --filter web-project-server test   # vitest (71/71)
pnpm build:client   # vite build (доступно в dist/manager, dist/admin)
```
