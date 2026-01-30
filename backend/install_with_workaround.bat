@echo off
echo Installing InsightFace with Workarounds
echo ========================================
echo.

cd /d "%~dp0"

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Checking for Visual C++ Build Tools...
python check_visual_cpp.py

echo.
echo Attempting to install InsightFace...
echo.

REM Try installing with pre-built wheels first
echo Method 1: Trying pre-built wheels...
pip install --only-binary :all: insightface==0.7.3
if %errorlevel% == 0 (
    echo.
    echo SUCCESS! InsightFace installed using pre-built wheels.
    goto :success
)

echo.
echo Method 2: Trying to install from source (requires Visual C++)...
pip install insightface==0.7.3
if %errorlevel% == 0 (
    echo.
    echo SUCCESS! InsightFace installed from source.
    goto :success
)

echo.
echo ========================================
echo Installation failed!
echo.
echo You need to install Microsoft Visual C++ Build Tools.
echo.
echo Download from: https://visualstudio.microsoft.com/visual-cpp-build-tools/
echo.
echo After installing, restart this script.
echo.
pause
exit /b 1

:success
echo.
echo ========================================
echo Installation complete!
echo.
echo Verifying installation...
python -c "import insightface; print('InsightFace version:', getattr(insightface, '__version__', 'installed'))"
if %errorlevel% == 0 (
    echo.
    echo ✅ InsightFace is ready to use!
) else (
    echo.
    echo ⚠️  InsightFace installed but import failed. Check for other dependencies.
)
echo.
pause

