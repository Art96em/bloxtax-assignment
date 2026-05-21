# Bloxtax Transactions

A crypto transaction dashboard with filtering, sorting, pagination, and Excel export functionality.

## Features

- **Data table** — view crypto transactions in a responsive tabular format
- **Server-side pagination** — efficient data fetching with configurable page size
- **Filtering & sorting** — filter by network, method, sender/receiver address, currencies, and dates; sort by date, method, network, buy/sell amount
- **CSV export** — export current view or full filtered dataset
- **Debounced search** — fast typing experience while searching sender address
- **Responsive design** — works on desktop and mobile devices
- **Hot reload** — instant browser updates during development

## Tech Stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Runtime  | [Bun](https://bun.sh)                           |
| Frontend | React 19, served via `Bun.serve()` HTML imports |
| Styling  | Tailwind CSS v4, shadcn/ui components           |
| Database | SQLite + Drizzle ORM                            |
| Bundler  | Built into Bun                                  |

## Prerequisites

- **Bun ≥ 1.3** — [Install here](https://bun.sh)

## Installation

```bash
# Clone or navigate to the project directory
cd technical-assignment

# Install dependencies
bun install
```

## Running the Project

```bash
# Start development server with hot reload
bun run dev
```

The app will be available at **`http://localhost:3000`**

## Project Structure

```
src/
├── index.ts              # Bun server entry point
├── index.html            # HTML template
├── frontend.tsx          # React root component
├── App.tsx               # Main app component
├── api/
│   ├── client.ts         # API client utilities
│   ├── transactions.ts   # Transaction API methods
│   └── database/         # Database setup & schema
├── components/
│   ├── transactions/     # Table, filters, pagination, grid
│   └── ui/               # shadcn/ui components
├── hooks/                # Custom React hooks
├── lib/                  # Utilities (CSV export)
└── types/                # TypeScript types
```

## API Endpoints

### `GET /api/transactions`

Fetch transactions with filtering, sorting, and pagination.

**Query Parameters:**

- `network` — filter by network (e.g., "ethereum")
- `method` — filter by method
- `senderAddress` — search by sender address
- `receiverAddress` — search by receiver address
- `txHash` — search by transaction hash
- `buyCurrency` — filter by buy currency
- `sellCurrency` — filter by sell currency
- `dateFrom` — filter from date (ISO 8601)
- `dateTo` — filter to date (ISO 8601)
- `sortBy` — sort field (default: "date")
- `order` — sort order: "asc" or "desc" (default: "desc")
- `page` — page number (default: 1)
- `limit` — items per page (default: 20)

**Example:**

```
GET /api/transactions?network=ethereum&page=1&limit=20&sortBy=date&order=desc
```

## Database

The SQLite database is pre-populated and included in the repository at `src/api/database/database.db`. No migration or seeding is required.

## Building for Production

```bash
bun build src/index.ts
```

## Notes

- The project uses Bun's built-in bundler — no Webpack or Vite configuration needed
- `.env` files are automatically loaded by Bun
- CSS is bundled by Bun and includes Tailwind CSS processing
- Custom table scrollbar styles are included for better desktop UX
