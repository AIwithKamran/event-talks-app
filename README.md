# BigQuery Release Notes App (AiWithKamran-event-talks-app)

A lightweight web application built with Python Flask, HTML, CSS, and vanilla JavaScript. It fetches the latest Google Cloud BigQuery release notes directly from their XML feed, parses them, and displays them in a clean, modern interface.

## Features
- **Live Feed Parsing**: Fetches and parses the official BigQuery Atom/XML release notes feed.
- **Modern UI**: Clean design with dynamic typography and responsive grids.
- **Dark Mode**: Integrated dark theme toggle using CSS variables and `localStorage` to save your preference.
- **Social Sharing**: A quick "Tweet about this" button dynamically generated for every individual release note.
- **No Heavy Frontend Frameworks**: Built purely with Vanilla JS and CSS for maximum speed and simplicity.

## Tech Stack
- **Backend**: Python 3, Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Icons**: FontAwesome

## Getting Started

### Prerequisites
- Python 3.8+
- `pip` package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/AiWithKamran-event-talks-app.git
   cd AiWithKamran-event-talks-app
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application:**
   ```bash
   python app.py
   ```

4. **View the app:**
   Open your browser and navigate to `http://127.0.0.1:5000/`.

## License
MIT License
