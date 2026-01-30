@echo off
echo Installing FaceGuard Backend Dependencies...
echo ============================================
echo.

cd /d "%~dp0"

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Installing base dependencies...
pip install --upgrade pip
pip install numpy==1.24.3
pip install opencv-python-headless==4.8.1.78
pip install onnxruntime==1.16.3

echo.
echo Installing InsightFace (this may take a few minutes)...
pip install insightface==0.7.3

echo.
echo Installing remaining dependencies...
pip install -r requirements.txt

echo.
echo ============================================
echo Installation complete!
echo.
echo To start the server, run:
echo   uvicorn main:app --reload
echo.
pause

