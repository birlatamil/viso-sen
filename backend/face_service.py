"""
InsightFace integration for face detection and embedding extraction
Pinecone integration for vector search
"""
import insightface
import cv2
import numpy as np
from PIL import Image
import io
import os
from typing import List, Tuple, Optional
from pinecone import Pinecone

class FaceService:
    """Service for face detection and embedding extraction using InsightFace + Pinecone"""
    
    def __init__(self):
        """Initialize InsightFace model and Pinecone client"""
        self.app = None
        self.similarity_threshold = 0.6  # Cosine similarity threshold
        self._initialized = False
        self.pc = None
        self.index = None
    
    def _ensure_initialized(self):
        """Lazy initialization of InsightFace and Pinecone"""
        if self._initialized:
            return
        
        # 1. Initialize InsightFace
        try:
            self.app = insightface.app.FaceAnalysis(name='buffalo_l')
            self.app.prepare(ctx_id=-1, det_size=(640, 640))
        except Exception as e:
            # (Keep existing error handling logs...)
            print(f"InsightFace Init Error: {e}")
            raise RuntimeError(str(e))

        # 2. Initialize Pinecone
        try:
            api_key = os.getenv("PINECONE_API_KEY")
            index_name = os.getenv("PINECONE_INDEX")
            
            if api_key and index_name:
                self.pc = Pinecone(api_key=api_key)
                self.index = self.pc.Index(index_name)
                print(f"Connected to Pinecone Index: {index_name}")
            else:
                print("Warning: PINECONE_API_KEY or PINECONE_INDEX not set. Vector search will fail.")
                
        except Exception as e:
            print(f"Pinecone Init Error: {e}")
        
        self._initialized = True
    
    def extract_face_embeddings(self, image_bytes: bytes) -> List[Tuple[np.ndarray, dict]]:
        """Extract face embeddings from an image"""
        self._ensure_initialized()
        
        image = Image.open(io.BytesIO(image_bytes))
        image_rgb = image.convert('RGB')
        img_array = np.array(image_rgb)
        img_bgr = cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR)
        
        faces = self.app.get(img_bgr)
        
        results = []
        for face in faces:
            embedding = face.embedding
            bbox = face.bbox.tolist()
            confidence = face.det_score
            
            face_info = {
                'bbox': bbox,
                'confidence': float(confidence),
                'age': int(face.age) if hasattr(face, 'age') else None,
                'gender': int(face.gender) if hasattr(face, 'gender') else None
            }
            results.append((embedding, face_info))
        
        return results
    
    def register_face_vector(self, identity_id: str, embedding: np.ndarray):
        """Upload face vector to Pinecone"""
        self._ensure_initialized()
        if not self.index:
            raise RuntimeError("Pinecone not initialized")
            
        # IDs must be strings in Pinecone
        self.index.upsert(
            vectors=[{
                "id": identity_id, 
                "values": embedding.tolist()
            }]
        )

    def find_matching_face_pinecone(self, query_embedding: np.ndarray) -> Optional[Tuple[str, float]]:
        """
        Find matching face using Pinecone vector search
        Returns: (identity_id, similarity_score) or None
        """
        self._ensure_initialized()
        if not self.index:
            return None
            
        try:
            results = self.index.query(
                vector=query_embedding.tolist(),
                top_k=1,
                include_values=False
            )
            
            if results and results.matches:
                match = results.matches[0]
                if match.score >= self.similarity_threshold:
                    return (match.id, float(match.score))
                    
            return None
            
        except Exception as e:
            print(f"Pinecone Query Error: {e}")
            return None
        
    def register_face(self, image_bytes: bytes) -> Optional[np.ndarray]:
        """Legacy helper: returns embedding for first face"""
        faces = self.extract_face_embeddings(image_bytes)
        if not faces:
            return None
        # Sort by confidence
        faces.sort(key=lambda x: x[1]['confidence'], reverse=True)
        return faces[0][0]

# Global instance
face_service = FaceService()

