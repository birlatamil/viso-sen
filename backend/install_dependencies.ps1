# Install FaceGuard Backend Dependencies
Write-Host "Installing FaceGuard Backend Dependencies..." -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

Write-Host ""
Write-Host "Upgrading pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip

Write-Host ""
Write-Host "Installing base dependencies..." -ForegroundColor Yellow
pip install numpy==1.24.3
pip install opencv-python-headless==4.8.1.78
pip install onnxruntime==1.16.3

Write-Host ""
Write-Host "Installing InsightFace (this may take a few minutes)..." -ForegroundColor Yellow
pip install insightface==0.7.3

Write-Host ""
Write-Host "Installing remaining dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "Installation complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the server, run:" -ForegroundColor Cyan
Write-Host "  uvicorn main:app --reload" -ForegroundColor White

