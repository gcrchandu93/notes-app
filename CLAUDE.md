# Notes App - Claude Documentation

## Project Overview
A simple, elegant Notes App built with Express.js backend and vanilla JavaScript frontend. Store, create, update, and delete notes with a beautiful UI.

## Project Structure
```
notes-app/
├── src/
│   ├── server.js          (Express backend with all API endpoints)
│   └── notes.json         (Persisted notes data)
├── public/
│   ├── index.html         (HTML frontend)
│   ├── style.css          (Beautiful styling)
│   └── app.js             (Frontend JavaScript logic)
├── package.json           (Project dependencies)
├── CLAUDE.md              (This documentation)
└── .claudeignore          (Files for Claude to ignore)
```

## Features
- ✅ Create new notes with title and content
- ✅ View all notes in a beautiful grid layout
- ✅ Delete notes with confirmation
- ✅ Notes persist in `notes.json` file
- ✅ Responsive design for mobile and desktop
- ✅ Timestamps for created and updated dates

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

### Get All Notes
- **GET** `/api/notes`
- Returns: Array of all notes

### Get Single Note
- **GET** `/api/notes/:id`
- Returns: Single note object

### Create Note
- **POST** `/api/notes`
- Body: `{ "title": "string", "content": "string" }`
- Returns: Created note object with ID and timestamps

### Update Note
- **PUT** `/api/notes/:id`
- Body: `{ "title": "string", "content": "string" }`
- Returns: Updated note object

### Delete Note
- **DELETE** `/api/notes/:id`
- Returns: Deleted note object

## Development
For development with auto-reload:
```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when files change.

## Future Enhancements
- [ ] Edit note functionality
- [ ] Search/filter notes
- [ ] Categories/tags for notes
- [ ] Dark mode
- [ ] Export notes to PDF
- [ ] User authentication

## Notes
- Notes are stored in `src/notes.json`
- Each note has a unique ID based on timestamp
- Timestamps are automatically added for creation and updates
