#!/usr/bin/env python
"""Test InsightFace initialization and model download"""
import sys
import traceback

print("Testing InsightFace Initialization...")
print("=" * 50)

try:
    print("1. Importing insightface...")
    import insightface
    print("   ✓ InsightFace imported successfully")
    
    print("\n2. Creating FaceAnalysis instance...")
    app = insightface.app.FaceAnalysis(name='buffalo_l')
    print("   ✓ FaceAnalysis created")
    
    print("\n3. Preparing model (this will download if not cached)...")
    print("   This may take a few minutes on first run...")
    app.prepare(ctx_id=-1, det_size=(640, 640))
    print("   ✓ Model prepared successfully")
    
    print("\n4. Testing face detection on dummy image...")
    import numpy as np
    import cv2
    # Create a dummy image (black image)
    dummy_img = np.zeros((640, 640, 3), dtype=np.uint8)
    faces = app.get(dummy_img)
    print(f"   ✓ Face detection works (found {len(faces)} faces in dummy image)")
    
    print("\n" + "=" * 50)
    print("✅ All tests passed! InsightFace is working correctly.")
    print("\nThe model is ready to use. You can now start the backend server.")
    
except ImportError as e:
    print(f"\n❌ Import Error: {e}")
    print("   Make sure InsightFace is installed: pip install insightface")
    sys.exit(1)
    
except Exception as e:
    print(f"\n❌ Error: {e}")
    print("\nFull traceback:")
    traceback.print_exc()
    print("\n" + "=" * 50)
    print("Troubleshooting:")
    print("1. Check internet connection (model needs to download)")
    print("2. Check firewall/proxy settings")
    print("3. Ensure sufficient disk space")
    print("4. Check model cache directory permissions")
    print("   Location: ~/.insightface/models/")
    sys.exit(1)


