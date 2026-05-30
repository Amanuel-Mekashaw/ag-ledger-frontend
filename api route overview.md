# API Routes Overview

## Auth Routes (`/auth`)

| Method | Path                   | Description              | Auth Required | Request Body                                        | Query Params | Path Params |
| ------ | ---------------------- | ------------------------ | ------------- | --------------------------------------------------- | ------------ | ----------- |
| POST   | `/auth/register`       | Register a new user      | No            | `CreateUserInput` (fullName, email, password, role) | -            | -           |
| POST   | `/auth/login`          | Login and obtain tokens  | No            | `email`, `password`                                 | -            | -           |
| POST   | `/auth/refresh`        | Refresh access token     | No            | `refreshToken`                                      | -            | -           |
| GET    | `/auth/me`             | Get current user profile | Yes (Bearer)  | -                                                   | -            | -           |
| POST   | `/auth/reset-password` | Reset password           | Yes (Bearer)  | `newPassword`                                       | -            | -           |

## User Routes (`/admin/users`)

| Method | Path               | Description             | Auth         | RBAC  | Request Body      | Query Params | Path Params |
| ------ | ------------------ | ----------------------- | ------------ | ----- | ----------------- | ------------ | ----------- |
| POST   | `/admin/users/`    | Create new user (admin) | Yes (Bearer) | ADMIN | `CreateUserInput` | -            | -           |
| PATCH  | `/admin/users/:id` | Update user             | Yes (Bearer) | ADMIN | `UpdateUserInput` | -            | `id`        |
| DELETE | `/admin/users/:id` | Soft‑delete user        | Yes (Bearer) | ADMIN | -                 | -            | `id`        |
| GET    | `/admin/users/`    | List all users          | Yes (Bearer) | ADMIN | -                 | -            | -           |
| GET    | `/admin/users/:id` | Get user details        | Yes (Bearer) | ADMIN | -                 | -            | `id`        |

## Car Routes (`/cars`)

| Method | Path                | Description                     | Auth         | Request Body     | Query Params                                          | Path Params |
| ------ | ------------------- | ------------------------------- | ------------ | ---------------- | ----------------------------------------------------- | ----------- |
| POST   | `/cars/`            | Create car                      | Yes (Bearer) | `CreateCarInput` | -                                                     | -           |
| GET    | `/cars/`            | List cars (paginated, filtered) | Yes (Bearer) | -                | `page`, `limit`, `search`, `status`, `includeDeleted` | -           |
| GET    | `/cars/:id`         | Get car details                 | Yes (Bearer) | -                | -                                                     | `id`        |
| PATCH  | `/cars/:id`         | Update car                      | Yes (Bearer) | `UpdateCarInput` | -                                                     | `id`        |
| DELETE | `/cars/:id`         | Soft‑delete car                 | Yes (Bearer) | -                | -                                                     | `id`        |
| POST   | `/cars/:id/restore` | Restore car                     | Yes (Bearer) | -                | -                                                     | `id`        |

## Insurance Routes (`/insurances`)

| Method | Path                      | Description           | Auth         | Request Body           | Query Params                                         | Path Params |
| ------ | ------------------------- | --------------------- | ------------ | ---------------------- | ---------------------------------------------------- | ----------- |
| POST   | `/insurances/`            | Create insurance      | Yes (Bearer) | `CreateInsuranceInput` | -                                                    | -           |
| GET    | `/insurances/`            | List insurances       | Yes (Bearer) | -                      | `page`, `limit`, `carId`, `status`, `includeDeleted` | -           |
| GET    | `/insurances/:id`         | Get insurance details | Yes (Bearer) | -                      | -                                                    | `id`        |
| PATCH  | `/insurances/:id`         | Update insurance      | Yes (Bearer) | `UpdateInsuranceInput` | -                                                    | `id`        |
| DELETE | `/insurances/:id`         | Soft‑delete insurance | Yes (Bearer) | -                      | -                                                    | `id`        |
| POST   | `/insurances/:id/restore` | Restore insurance     | Yes (Bearer) | -                      | -                                                    | `id`        |

## Trip Routes (`/trips`)

| Method | Path                 | Description                                    | Auth         | Request Body      | Query Params                                                   | Path Params |
| ------ | -------------------- | ---------------------------------------------- | ------------ | ----------------- | -------------------------------------------------------------- | ----------- |
| POST   | `/trips/`            | Create trip                                    | Yes (Bearer) | `CreateTripInput` | -                                                              | -           |
| GET    | `/trips/`            | List trips                                     | Yes (Bearer) | -                 | `page`, `limit`, `carId`, `status`, `search`, `includeDeleted` | -           |
| GET    | `/trips/:id`         | Get trip (incl. containers, incomes, expenses) | Yes (Bearer) | -                 | -                                                              | `id`        |
| PATCH  | `/trips/:id`         | Update trip                                    | Yes (Bearer) | `UpdateTripInput` | -                                                              | `id`        |
| DELETE | `/trips/:id`         | Soft‑delete trip                               | Yes (Bearer) | -                 | -                                                              | `id`        |
| POST   | `/trips/:id/restore` | Restore trip                                   | Yes (Bearer) | -                 | -                                                              | `id`        |

## Container Routes (`/containers`)

| Method | Path                      | Description           | Auth         | Request Body           | Query Params                                | Path Params |
| ------ | ------------------------- | --------------------- | ------------ | ---------------------- | ------------------------------------------- | ----------- |
| POST   | `/containers/`            | Create container      | Yes (Bearer) | `CreateContainerInput` | -                                           | -           |
| GET    | `/containers/`            | List containers       | Yes (Bearer) | -                      | `page`, `limit`, `tripId`, `includeDeleted` | -           |
| GET    | `/containers/:id`         | Get container details | Yes (Bearer) | -                      | -                                           | `id`        |
| PATCH  | `/containers/:id`         | Update container      | Yes (Bearer) | `UpdateContainerInput` | -                                           | `id`        |
| DELETE | `/containers/:id`         | Soft‑delete container | Yes (Bearer) | -                      | -                                           | `id`        |
| POST   | `/containers/:id/restore` | Restore container     | Yes (Bearer) | -                      | -                                           | `id`        |

## Income Routes (`/incomes`)

| Method | Path                   | Description               | Auth         | Request Body        | Query Params                                            | Path Params |
| ------ | ---------------------- | ------------------------- | ------------ | ------------------- | ------------------------------------------------------- | ----------- |
| POST   | `/incomes/`            | Create income             | Yes (Bearer) | `CreateIncomeInput` | -                                                       | -           |
| GET    | `/incomes/`            | List incomes              | Yes (Bearer) | -                   | `page`, `limit`, `tripId`, `category`, `includeDeleted` | -           |
| GET    | `/incomes/byrange`     | Get incomes by date range | Yes (Bearer) | -                   | `from`, `to`                                            | -           |
| GET    | `/incomes/:id`         | Get income detail         | Yes (Bearer) | -                   | -                                                       | `id`        |
| PATCH  | `/incomes/:id`         | Update income             | Yes (Bearer) | `UpdateIncomeInput` | -                                                       | `id`        |
| DELETE | `/incomes/:id`         | Soft‑delete income        | Yes (Bearer) | -                   | -                                                       | `id`        |
| POST   | `/incomes/:id/restore` | Restore income            | Yes (Bearer) | -                   | -                                                       | `id`        |

## Expense Routes (`/expenses`)

| Method | Path                    | Description                                          | Auth         | Request Body         | Query Params                                                     | Path Params |
| ------ | ----------------------- | ---------------------------------------------------- | ------------ | -------------------- | ---------------------------------------------------------------- | ----------- |
| POST   | `/expenses/`            | Create expense (trip-related or general car expense) | Yes (Bearer) | `CreateExpenseInput` | -                                                                | -           |
| GET    | `/expenses/byrange`     | Get expenses within a date range                     | Yes (Bearer) | -                    | `from`, `to`                                                     | -           |
| GET    | `/expenses/`            | List expenses                                        | Yes (Bearer) | -                    | `page`, `limit`, `tripId`, `carId`, `category`, `includeDeleted` | -           |
| GET    | `/expenses/:id`         | Get expense details                                  | Yes (Bearer) | -                    | -                                                                | `id`        |
| PATCH  | `/expenses/:id`         | Update expense                                       | Yes (Bearer) | `UpdateExpenseInput` | -                                                                | `id`        |
| DELETE | `/expenses/:id`         | Soft‑delete expense                                  | Yes (Bearer) | -                    | -                                                                | `id`        |
| POST   | `/expenses/:id/restore` | Restore expense                                      | Yes (Bearer) | -                    | -                                                                | `id`        |

## Report Routes (`/reports`)

| Method | Path                 | Description                        | Auth         | Query Params                                          |
| ------ | -------------------- | ---------------------------------- | ------------ | ----------------------------------------------------- |
| GET    | `/reports/dashboard` | Dashboard summary (totals, counts) | Yes (Bearer) | -                                                     |
| GET    | `/reports/financial` | Financial report (monthly/yearly)  | Yes (Bearer) | `period` (e.g., `monthly`, `yearly`), `year`, `month` |
| GET    | `/reports/trip/:id`  | Trip financials and containers     | Yes (Bearer) | -                                                     |
| GET    | `/reports/car/:id`   | Car analytics (trips, profit)      | Yes (Bearer) | -                                                     |
| GET    | `/reports/insurance` | Insurance status report            | Yes (Bearer) | `status` (e.g., `expiringSoon`)                       |

---

**Note**: All request bodies follow the Zod validation schemas in `src/validations/`. Query parameters support pagination (`page`, `limit`) and filtering as indicated. All routes are protected by Bearer JWT authentication (`authMiddleware`). Soft‑delete endpoints use a boolean `includeDeleted` query parameter to include soft‑deleted records in listings.
