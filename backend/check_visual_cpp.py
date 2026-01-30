#!/usr/bin/env python
"""Check if Visual C++ Build Tools are available"""
import subprocess
import sys
import os

def check_visual_cpp():
    """Check if Visual C++ compiler is available"""
    print("Checking for Visual C++ Build Tools...")
    print("=" * 50)
    
    # Try to find cl.exe (Visual C++ compiler)
    try:
        result = subprocess.run(
            ['where', 'cl.exe'],
            capture_output=True,
            text=True,
            shell=True
        )
        if result.returncode == 0:
            print("✓ Visual C++ compiler found!")
            print(f"  Location: {result.stdout.strip()}")
            return True
        else:
            print("✗ Visual C++ compiler not found in PATH")
    except Exception as e:
        print(f"✗ Error checking for compiler: {e}")
    
    # Check common installation paths
    common_paths = [
        r"C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\VC\Tools\MSVC",
        r"C:\Program Files\Microsoft Visual Studio\2022\BuildTools\VC\Tools\MSVC",
        r"C:\Program Files (x86)\Microsoft Visual Studio\2019\BuildTools\VC\Tools\MSVC",
        r"C:\Program Files\Microsoft Visual Studio\2019\BuildTools\VC\Tools\MSVC",
    ]
    
    found = False
    for path in common_paths:
        if os.path.exists(path):
            print(f"✓ Visual Studio Build Tools found at: {path}")
            found = True
            break
    
    if not found:
        print("\n❌ Visual C++ Build Tools not found!")
        print("\nTo install InsightFace, you need Microsoft C++ Build Tools.")
        print("\nDownload and install from:")
        print("  https://visualstudio.microsoft.com/visual-cpp-build-tools/")
        print("\nOr use the direct link:")
        print("  https://aka.ms/vs/17/release/vs_buildtools.exe")
        print("\nDuring installation, select:")
        print("  - C++ build tools workload")
        print("  - MSVC v143 - VS 2022 C++ x64/x86 build tools")
        print("\nAfter installation, restart your terminal and try again.")
        return False
    
    return True

if __name__ == "__main__":
    if check_visual_cpp():
        print("\n✅ You should be able to install InsightFace!")
        sys.exit(0)
    else:
        print("\n⚠️  Please install Visual C++ Build Tools first.")
        sys.exit(1)


