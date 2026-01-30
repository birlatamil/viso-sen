@echo off
REM Startup script for FaceGuard backend (Windows)

echo Starting FaceGuard Backend...
echo ================================

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Check dependencies
echo Checking dependencies...
python check_dependencies.py
if errorlevel 1 (
    echo.
    echo Dependencies are missing. Installing...
    call install_dependencies.bat
    if errorlevel 1 (
        echo.
        echo Installation failed. Please run install_dependencies.bat manually.
        pause
        exit /b 1
    )
)

REM Initialize database
echo Initializing database...
python -c "from database import init_db; init_db()"

REM Start server
echo.
echo Starting FastAPI server...
echo API will be available at http://localhost:8000
echo API docs at http://localhost:8000/docs
echo.
uvicorn main:app --reload --host 0.0.0.0 --port 8000

