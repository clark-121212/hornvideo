# VidShare - Video Upload & Download Website

A simple YouTube-like video upload and download website built with HTML, CSS, JavaScript, Node.js, and Express.

## Features

✨ **Upload Videos** - Upload video files up to 150MB
📹 **Download Videos** - Download any uploaded video
🎨 **Modern UI** - Beautiful, responsive design
📱 **Mobile Friendly** - Works on all devices
🔒 **Safe File Handling** - Only video files allowed

## Requirements

- Node.js (v12 or higher)
- npm

## Installation

1. Navigate to the project directory:
```bash
cd "path/to/test"
```

2. Install dependencies:
```bash
npm install
```

## Running the Website

Start the server:
```bash
npm start
```

The website will be available at: **http://localhost:3000**

## Usage

1. **Upload a Video:**
   - Click on the upload area or drag and drop a video file
   - Maximum file size: 150MB
   - Supported formats: MP4, MPEG, MOV, AVI

2. **Download a Video:**
   - Click the "Download" button on any video card

3. **Delete a Video:**
   - Click the "Delete" button on any video card

## File Structure

```
test/
├── server.js              # Express server & API endpoints
├── package.json           # Node dependencies
├── videos/                # Uploaded videos stored here
└── public/
    ├── index.html         # Main HTML page
    ├── style.css          # Styling
    └── script.js          # Frontend functionality
```

## Technical Details

- **Backend:** Node.js with Express.js
- **File Upload:** Multer (max 150MB)
- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Storage:** Local filesystem (videos folder)

## Notes

- Videos are stored in the `videos/` folder
- File size limit: 150MB
- Video files are not deleted when server restarts
- For production use, consider using a database and cloud storage

## License

MIT
