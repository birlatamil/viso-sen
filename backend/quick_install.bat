@echo off
echo Quick Install - InsightFace and Dependencies
echo =============================================
echo.

cd /d "%~dp0"

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Step 1: Upgrading pip...
python -m pip install --upgrade pip

echo.
echo Step 2: Installing NumPy...
pip install numpy==1.24.3

echo.
echo Step 3: Installing OpenCV...
pip install opencv-python-headless==4.8.1.78

echo.
echo Step 4: Installing ONNX Runtime...
pip install onnxruntime==1.16.3

echo.
echo Step 5: Installing InsightFace (this may take 2-3 minutes)...
pip install insightface==0.7.3

echo.
echo Step 6: Installing remaining packages...
pip install fastapi==0.104.1 uvicorn[standard]==0.24.0 python-multipart==0.0.6
pip install pillow==10.1.0 sqlalchemy==2.0.23 aiosqlite==0.19.0
pip install pydantic==2.5.0 python-jose[cryptography]==3.3.0
pip install python-dotenv==1.0.0 aiofiles==23.2.1

echo.
echo =============================================
echo Installation complete!
echo.
echo Verifying installation...
python check_dependencies.py

echo.
echo If all checks passed, you can now start the server with:
echo   uvicorn main:app --reload
echo.
pause


