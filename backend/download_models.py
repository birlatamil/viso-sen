
import os
import zipfile
import requests
from pathlib import Path

def download_buffalo_l():
    # Define paths
    home = str(Path.home())
    model_dir = os.path.join(home, '.insightface', 'models', 'buffalo_l')
    zip_path = os.path.join(home, '.insightface', 'models', 'buffalo_l.zip')
    
    # Create directory if it doesn't exist
    os.makedirs(os.path.dirname(zip_path), exist_ok=True)
    
    # URL for buffalo_l model pack (official InsightFace)
    # Using a reliable mirror or the direct link if possible. 
    # The official one is often hosted on Google Drive or Dropbox which is hard to download via script.
    # However, InsightFace also has them on their file server.
    url = 'https://github.com/deepinsight/insightface/releases/download/v0.7/buffalo_l.zip'
    
    if os.path.exists(os.path.join(model_dir, 'det_10g.onnx')):
        print(f"Models already exist in {model_dir}")
        return True

    print(f"Downloading buffalo_l model pack from {url}...")
    try:
        response = requests.get(url, stream=True)
        response.raise_for_status()
        
        with open(zip_path, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        
        print(f"Extracting to {model_dir}...")
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            zip_ref.extractall(model_dir)
        
        os.remove(zip_path)
        print("Download and extraction complete!")
        return True
    except Exception as e:
        print(f"Failed to download models: {e}")
        return False

if __name__ == "__main__":
    download_buffalo_l()
