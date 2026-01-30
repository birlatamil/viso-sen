#!/usr/bin/env python
"""Check if all required dependencies are installed"""
import sys

missing = []
required = {
    'fastapi': 'FastAPI',
    'uvicorn': 'Uvicorn',
    'insightface': 'InsightFace',
    'cv2': 'OpenCV (opencv-python-headless)',
    'numpy': 'NumPy',
    'sqlalchemy': 'SQLAlchemy',
    'pydantic': 'Pydantic',
    'PIL': 'Pillow',
}

print("Checking dependencies...")
print("=" * 50)

for module_name, display_name in required.items():
    try:
        if module_name == 'cv2':
            import cv2
        elif module_name == 'PIL':
            from PIL import Image
        else:
            __import__(module_name)
        print(f"✓ {display_name}")
    except ImportError:
        print(f"✗ {display_name} - MISSING")
        missing.append(display_name)

print("=" * 50)

if missing:
    print(f"\n❌ Missing dependencies: {', '.join(missing)}")
    print("\nTo install, run:")
    print("  pip install -r requirements.txt")
    print("\nOr use the installation script:")
    print("  install_dependencies.bat")
    sys.exit(1)
else:
    print("\n✅ All dependencies are installed!")
    sys.exit(0)


