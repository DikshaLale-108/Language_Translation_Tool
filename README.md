# CodeAlpha Task 1 - Language Translation Tool

A beginner-friendly Flask web application that translates text between languages.

## Requirements
- Python 3.10 or newer
- Internet connection
- Flask
- deep-translator

## Run on Windows (VS Code terminal)

Open this project folder in VS Code, then run:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

If PowerShell blocks activation, use Command Prompt terminal and run:

```cmd
venv\Scripts\activate.bat
python -m pip install -r requirements.txt
python app.py
```

Open this address in your browser:

http://127.0.0.1:5000

Press Ctrl+C in the terminal to stop the server.

## Project structure

```text
CodeAlpha_Task1_Language_Translation_Tool/
|-- app.py
|-- requirements.txt
|-- README.md
|-- templates/
|   `-- index.html
`-- static/
    |-- style.css
    `-- script.js
```

## Note
The translation service uses the `deep-translator` package and requires internet access. Translation availability depends on the external translation service.
