# Baseball Stats Application

A full-stack web application for managing and viewing baseball player statistics with AI-generated player descriptions.

## 🏗️ Project Structure

```
baseball/
├── baseball-app/
│   ├── backend/                 # FastAPI backend
│   │   ├── app/
│   │   │   ├── api/            # API routes
│   │   │   │   └── routes/     # Route handlers
│   │   │   ├── core/           # Core configuration
│   │   │   ├── models/         # SQLAlchemy models
│   │   │   ├── schemas/        # Pydantic schemas
│   │   │   ├── services/       # Business logic
│   │   │   └── main.py         # FastAPI app entry point
│   │   ├── alembic/            # Database migrations
│   │   ├── main.py             # Backward compatibility entry
│   │   └── requirements.txt    # Python dependencies
│   │
│   └── frontend2/              # React + TypeScript frontend
│       ├── src/
│       │   ├── components/     # React components
│       │   ├── hooks/          # Custom React hooks
│       │   ├── services/       # API service layer
│       │   ├── types/          # TypeScript types
│       │   └── config.ts       # Configuration
│       └── package.json        # Node dependencies
│
└── README.md                   # This file
```

## 🚀 Features

- **Player Management**: View, sort, and edit baseball player statistics
- **AI-Generated Descriptions**: Automatic player descriptions using OpenAI GPT
- **Real-time Updates**: Edit player stats with automatic description regeneration
- **Pagination**: Navigate through players with configurable page sizes (10, 25, 50, or all)
- **Flexible Sorting**: Sort by any player field with ascending/descending order via sortable table headers
- **Responsive Design**: Modern UI built with Tailwind CSS

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **PostgreSQL** - Database
- **Alembic** - Database migrations
- **OpenAI API** - AI-generated player descriptions
- **Pydantic** - Data validation

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

## 📋 Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL database
- OpenAI API key (for player descriptions)

## 🔧 Backend Setup

### 1. Navigate to backend directory

```bash
cd baseball-app/backend
```

### 2. Create virtual environment

```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Variables

Create a `.env` file in the `baseball-app/backend/` directory:

```env
# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/baseball_db

# OpenAI/LLM Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
OPENAI_MAX_TOKENS=150
OPENAI_TEMPERATURE=0.7
OPENAI_SYSTEM_MESSAGE=You are a baseball statistics expert who writes concise, engaging player descriptions.

# External API Configuration
BASEBALL_API_URL=https://api.hirefraction.com/api/test/baseball

# CORS Configuration (comma-separated list)
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# API Configuration
DEFAULT_SORT_FIELD=hits
DEFAULT_SORT_ORDER=desc
DEFAULT_PAGE_SIZE=25
```

### 5. Database Setup

```bash
# Run migrations
alembic upgrade head
```

### 6. Run the backend

```bash
# Using uvicorn directly
uvicorn app.main:app --reload --port 8000

# Or using the backward-compatible entry point
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

API documentation (Swagger UI): `http://localhost:8000/docs`

## 🎨 Frontend Setup

### 1. Navigate to frontend directory

```bash
cd baseball-app/frontend2
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the `baseball-app/frontend2/` directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000
```

**Note**: Vite requires the `VITE_` prefix for environment variables to be exposed to the client.

### 4. Run the frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📚 Backend Architecture

### Code Structure

```
app/
├── main.py              # FastAPI app initialization, middleware, route registration
├── api/
│   └── routes/
│       ├── health.py    # Health check endpoint
│       ├── players.py   # Player CRUD endpoints
│       └── seed.py      # Database seeding endpoint
├── core/
│   ├── config.py        # Application configuration (environment variables)
│   └── database.py      # Database connection and session management
├── models/
│   └── player.py        # SQLAlchemy Player model
├── schemas/
│   └── player.py        # Pydantic schemas (PlayerResponse, PlayerUpdate, etc.)
└── services/
    ├── llm_service.py   # OpenAI integration for player descriptions
    └── api_client.py    # External API client for fetching baseball data
```

### API Endpoints

#### Health Check
- `GET /health` - Health check endpoint

#### Players
- `GET /players` - Get paginated players with sorting
  - Query parameters:
    - `page` (int, default: 1) - Page number (1-indexed)
    - `page_size` (str, default: "25") - Items per page: "10", "25", "50", or "all"
    - `sort_by` (str, default: "hits") - Field to sort by (any valid player field)
    - `sort_order` (str, default: "desc") - Sort direction: "asc" or "desc"
  - Returns: `PaginatedPlayersResponse` with players array and pagination metadata
- `GET /players/{id}/description` - Get or generate player description
- `PUT /players/{id}` - Update player statistics

#### Data Management
- `POST /seed-data` - Seed database with player data from external API

### Key Features

1. **Modular Architecture**: Routes, services, and models are separated for maintainability
2. **Configuration Management**: All settings are configurable via environment variables
3. **Error Handling**: Comprehensive error handling with proper HTTP status codes
4. **Database Migrations**: Alembic for version-controlled database schema changes
5. **Type Safety**: Pydantic schemas for request/response validation

## 🎯 Frontend Architecture

### Code Structure

```
src/
├── components/
│   ├── PlayerList.tsx      # Main player list with sorting
│   ├── PlayerModal.tsx     # Player detail modal with edit functionality
│   └── PlayerEditForm.tsx  # Form for editing player statistics
├── hooks/
│   ├── useAsync.ts         # Generic async operation hook
│   └── usePlayerDescription.ts  # Player description fetching hook
├── services/
│   └── api.ts              # API client with axios
├── types/
│   └── Player.ts           # TypeScript Player interface
└── config.ts               # Application configuration
```

### Key Features

1. **Custom Hooks**: Reusable hooks for async operations and data fetching
2. **Type Safety**: Full TypeScript coverage
3. **Component Organization**: Feature-based component structure
4. **State Management**: React hooks for local state management
5. **Error Handling**: User-friendly error messages and loading states

### Component Hierarchy

```
App
└── PlayerList
    ├── Page Size Selector
    ├── Player Table (with sortable headers)
    ├── Pagination Controls
    └── PlayerModal (when player selected)
        ├── Player Stats Display
        ├── PlayerEditForm (when editing)
        └── Player Description
```

### User Interface Features

1. **Sortable Table Headers**: Click any column header (except Rank) to sort
   - First click: Sort descending (↓)
   - Second click: Sort ascending (↑)
   - Visual indicators show current sort field and direction

2. **Pagination**:
   - Page size options: 10, 25, 50, or All players
   - Previous/Next navigation buttons
   - Page number buttons (shows up to 5 pages)
   - Displays "Showing X to Y of Z players"

3. **Sortable Fields**: All player statistics fields are sortable:
   - Name, Position, Games, At-Bat, Runs, Hits
   - Doubles, Triples, Home Runs, RBI, Walks, Strikeouts
   - Stolen Bases, Caught Stealing, AVG, OBP, SLG, OPS

## 📊 Pagination & Sorting

### Pagination

The application supports flexible pagination with the following options:

- **Page Sizes**: 10, 25, 50, or "all" (shows all players)
- **Page Navigation**: Previous/Next buttons and direct page number selection
- **Pagination Metadata**: Shows "Showing X to Y of Z players"

### Sorting

Players can be sorted by any valid field with ascending or descending order:

**Sortable Fields**:
- `player_name`, `position`, `games`, `at_bat`, `runs`, `hits`
- `doubles`, `triples`, `home_runs`, `rbi`, `walks`, `strikeouts`
- `stolen_bases`, `caught_stealing`, `avg`, `obp`, `slg`, `ops`

**How to Sort**:
1. Click any column header (except "Rank") in the table
2. First click sorts descending (↓)
3. Second click sorts ascending (↑)
4. Visual indicators show the active sort field and direction

**Backend Sorting**:
- Default sort field: `hits` (descending)
- Configurable via `DEFAULT_SORT_FIELD` and `DEFAULT_SORT_ORDER` environment variables

## 🔄 Data Flow

### Fetching Players
1. User interacts with table (sorts by clicking header, changes page, or selects page size)
2. `PlayerList` uses `useAsync` hook with pagination/sorting parameters
3. Hook calls `getPlayers()` API function with current state
4. API request to backend `/players?page={page}&page_size={size}&sort_by={field}&sort_order={order}`
5. Backend queries database with pagination and sorting, returns paginated response
6. Frontend displays players in table with pagination controls

### Viewing Player Details
1. User clicks on player row
2. `PlayerModal` opens with player data
3. `usePlayerDescription` hook fetches description
4. If description exists in DB, return it
5. If not, backend generates using OpenAI API
6. Description is saved to database and returned
7. Frontend displays description

### Editing Player
1. User clicks "Edit" button in modal
2. `PlayerEditForm` displays with current values
3. User modifies statistics
4. On save, `updatePlayer()` API call
5. Backend updates player in database
6. Description is cleared (to regenerate with new stats)
7. Frontend refetches description
8. Updated player data propagated to parent

## 🧪 Development

### Backend Development

```bash
# Run with auto-reload
uvicorn app.main:app --reload

# Run migrations
alembic upgrade head

# Create new migration
alembic revision --autogenerate -m "description"
```

### Frontend Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Environment Variables Reference

### Backend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `OPENAI_API_KEY` | OpenAI API key for descriptions | Required |
| `OPENAI_MODEL` | OpenAI model to use | `gpt-4o-mini` |
| `OPENAI_MAX_TOKENS` | Max tokens for description | `150` |
| `OPENAI_TEMPERATURE` | Temperature for generation | `0.7` |
| `OPENAI_SYSTEM_MESSAGE` | System message for AI | (see config) |
| `BASEBALL_API_URL` | External API URL for seeding | (see config) |
| `CORS_ORIGINS` | Allowed CORS origins (comma-separated) | `http://localhost:3000,http://localhost:5173` |
| `DEFAULT_SORT_FIELD` | Default sort field | `hits` |
| `DEFAULT_SORT_ORDER` | Default sort order | `desc` |
| `DEFAULT_PAGE_SIZE` | Default page size | `25` |

### Frontend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8000` |

## 🐛 Troubleshooting

### Backend Issues

**Database connection errors**
- Verify `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Check database exists

**OpenAI API errors**
- Verify `OPENAI_API_KEY` is set correctly
- Check API key has sufficient credits
- Verify network connectivity

**Import errors**
- Ensure virtual environment is activated
- Run `pip install -r requirements.txt`
- Check Python version (3.11+)

### Frontend Issues

**API connection errors**
- Verify `VITE_API_BASE_URL` matches backend URL
- Ensure backend is running
- Check CORS configuration in backend

**Build errors**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (18+)

## 📄 License

This project is for educational/demonstration purposes.

## 🤝 Contributing

1. Follow the existing code structure
2. Maintain TypeScript/Python type safety
3. Add appropriate error handling
4. Update documentation for new features

