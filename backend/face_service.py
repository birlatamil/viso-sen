"""
InsightFace integration for face detection and embedding extraction
"""
import insightface
import cv2
import numpy as np
from PIL import Image
import io
from typing import List, Tuple, Optional

class FaceService:
    """Service for face detection and embedding extraction using InsightFace"""
    
    def __init__(self):
        """Initialize InsightFace model"""
        self.app = None
        self.similarity_threshold = 0.6  # Cosine similarity threshold for matching
        self._initialized = False
    
    def _ensure_initialized(self):
        """Lazy initialization of InsightFace model"""
        if self._initialized:
            return
        
        # Load the pretrained model (buffalo_l is high accuracy)
        # Model will be automatically downloaded on first use
        try:
            # Initialize FaceAnalysis without providers argument
            # The providers are handled internally by onnxruntime
            self.app = insightface.app.FaceAnalysis(name='buffalo_l')
            # Prepare with CPU context (ctx_id=-1 for CPU, 0+ for GPU)
            self.app.prepare(ctx_id=-1, det_size=(640, 640))
            self._initialized = True
        except Exception as e:
            import traceback
            error_details = traceback.format_exc()
            error_msg = (
                f"Failed to initialize InsightFace model.\n"
                f"Error: {str(e)}\n"
                f"Full traceback:\n{error_details}\n"
                f"Possible causes:\n"
                f"1. No internet connection (model needs to be downloaded on first use)\n"
                f"2. Model download failed (check firewall/proxy settings)\n"
                f"3. Insufficient disk space\n"
                f"4. Permission issues writing to model cache directory"
            )
            print(f"InsightFace Initialization Error:\n{error_msg}")  # Log to console
            raise RuntimeError(error_msg)
    
    def extract_face_embeddings(self, image_bytes: bytes) -> List[Tuple[np.ndarray, dict]]:
        """
        Extract face embeddings from an image
        
        Args:
            image_bytes: Image file as bytes
            
        Returns:
            List of tuples: (embedding_vector, face_info_dict)
        """
        self._ensure_initialized()
        
        # Convert bytes to numpy array
        image = Image.open(io.BytesIO(image_bytes))
        image_rgb = image.convert('RGB')
        img_array = np.array(image_rgb)
        
        # Convert RGB to BGR for OpenCV
        img_bgr = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
        
        # Detect faces and extract embeddings
        faces = self.app.get(img_bgr)
        
        results = []
        for face in faces:
            embedding = face.embedding  # 512-dimensional embedding vector
            bbox = face.bbox.tolist()  # Bounding box [x1, y1, x2, y2]
            confidence = face.det_score
            
            face_info = {
                'bbox': bbox,
                'confidence': float(confidence),
                'age': int(face.age) if hasattr(face, 'age') else None,
                'gender': int(face.gender) if hasattr(face, 'gender') else None
            }
            
            results.append((embedding, face_info))
        
        return results
    
    def register_face(self, image_bytes: bytes) -> Optional[np.ndarray]:
        """
        Register a single face from an image (for identity owners)
        
        Args:
            image_bytes: Image file as bytes
            
        Returns:
            Face embedding vector or None if no face detected
        """
        faces = self.extract_face_embeddings(image_bytes)
        
        if len(faces) == 0:
            return None
        
        if len(faces) > 1:
            # If multiple faces, use the one with highest confidence
            faces.sort(key=lambda x: x[1]['confidence'], reverse=True)
        
        return faces[0][0]  # Return embedding of the first (best) face
    
    def find_matching_face(
        self, 
        query_embedding: np.ndarray, 
        stored_embeddings: List[Tuple[str, np.ndarray]]
    ) -> Optional[Tuple[str, float]]:
        """
        Find matching face from stored embeddings using cosine similarity
        
        Args:
            query_embedding: Embedding vector to match
            stored_embeddings: List of (identity_id, embedding) tuples
            
        Returns:
            Tuple of (identity_id, similarity_score) or None if no match
        """
        if not stored_embeddings:
            return None
        
        # Normalize embeddings for cosine similarity
        query_norm = query_embedding / np.linalg.norm(query_embedding)
        
        best_match = None
        best_score = 0.0
        
        for identity_id, stored_embedding in stored_embeddings:
            stored_norm = stored_embedding / np.linalg.norm(stored_embedding)
            similarity = np.dot(query_norm, stored_norm)
            
            if similarity > best_score:
                best_score = similarity
                best_match = identity_id
        
        # Return match only if above threshold
        if best_score >= self.similarity_threshold:
            return (best_match, float(best_score))
        
        return None
    
    def cosine_similarity(self, embedding1: np.ndarray, embedding2: np.ndarray) -> float:
        """Calculate cosine similarity between two embeddings"""
        norm1 = embedding1 / np.linalg.norm(embedding1)
        norm2 = embedding2 / np.linalg.norm(embedding2)
        return float(np.dot(norm1, norm2))

# Global instance
face_service = FaceService()

