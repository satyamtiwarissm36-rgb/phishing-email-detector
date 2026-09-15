# PhishGuard Flask - templates + static

This project uses the standard Flask structure:

- `app.py` = Flask backend
- `templates/index.html` = frontend HTML template
- `static/style.css` = CSS
- `static/script.js` = JavaScript

## Run on Windows

Open the terminal in the project folder:

```bash
cd backend
```

Actually, this version keeps `app.py` in the project root, so use:

```bash
python -m pip install -r requirements.txt
python app.py
```

Then open:

http://127.0.0.1:5000/

Do NOT use Live Server.

## Structure

PhishGuard_Flask_Templates_Static/
├── app.py
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
