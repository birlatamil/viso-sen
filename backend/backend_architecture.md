# FaceGuard Backend Technical Architecture

## 1. System Overview
FaceGuard is a FastAPI-based backend system designed to manage identity verification and content consent for AI-generated media. It utilizes a hybrid cloud architecture:
-   **Vector Search**: Pinecone (for high-speed face matching).
-   **Relational Storage**: Supabase PostgreSQL (for user profiles, submissions, and consent state).
-   **Computer Vision**: InsightFace (`buffalo_l` model) for local face detection and embedding generation.

## 2. Technology Stack
-   **Runtime**: Python 3.10+
-   **Framework**: FastAPI
-   **ORM**: SQLAlchemy (Async/Sync hybrid usage patterns)
-   **ML Model**: InsightFace (ONNX Runtime)
-   **External Services**:
    -   **Pinecone**: Vector Database (Dimension: 512, Metric: Cosine)
    -   **Supabase**: PostgreSQL Database (Transaction Mode via Pooler)

## 3. High-Level Architecture
```mermaid
graph TD
    Client[Frontend Client] -->|HTTP REST| API[FastAPI Gateway (main.py)]
    
    subgraph "Core Services"
        API --> FS[Face Service (face_service.py)]
        API --> CE[Consent Engine (consent_engine.py)]
    end
    
    subgraph "Data Layer"
        FS -->|Generate Embedding| IF[InsightFace Model]
        FS -->|Upsert/Query Vectors| PC[(Pinecone Vector DB)]
        
        API -->|CRUD Operations| DB[(Supabase PostgreSQL)]
        CE -->|Match & Create Request| DB
    end
```

## 4. Key Components

### A. `main.py` (API Gateway)
-   **Role**: Entry point for the application.
-   **Responsibility**:
    -   Defines routes: `/register-face`, `/upload-content`, `/approve-consent`.
    -   Handles file I/O (image uploads).
    -   Orchestrates calls between `FaceService` and `ConsentEngine`.
    -   Manages Database Session lifecycle (`get_db` dependency).

### B. `face_service.py` (Computer Vision & Vector Logic)
-   **Role**: Abstraction layer for AI and Vector DB operations.
-   **Key Methods**:
    -   `extract_face_embeddings(bytes)`: Returns 512-dim vector from image.
    -   `register_face_vector(id, vector)`: Upserts vector to Pinecone with Identity ID.
    -   `find_matching_face_pinecone(vector)`: Queries Pinecone for nearest neighbor (Cosine Similarity > 0.6).
-   **Critical Detail**: Uses `buffalo_l` model. Ensures Pinecone index exists before querying.

### C. `consent_engine.py` (Business Logic)
-   **Role**: Manages the consent state machine.
-   **Workflow**:
    1.  Receives input face embeddings from `main.py`.
    2.  Calls `face_service` to find matches.
    3.  If match found, creates `ConsentRequest` in Supabase (`status="pending"`).
    4.  Handles `approve/reject` actions, generating cryptographic tokens on approval.

### D. `database.py` (Persistence)
-   **Role**: SQLAlchemy configuration.
-   **Configuration**:
    -   Connects to Supabase via Connection Pooler (Port 6543).
    -   Handles `postgres://` to `postgresql://` URI conversion for SQLAlchemy compatibility.
    -   Defines ORM Models: `IdentityOwner`, `ContentSubmission`, `ConsentRequest`.

## 5. Data Flow & Debugging Pathways

### Scenario 1: User Registration
1.  **Input**: Image + Metadata (Name, Email).
2.  **Process**:
    -   `FaceService` extracts embedding.
    -   `IdentityOwner` record created in Supabase (Metadata only).
    -   `FaceService` pushes Vector to Pinecone.
3.  **Debug Checkpoints**:
    -   *No face detected?* Check lighting/quality. Log: `InsightFace Error`.
    -   *Pinecone Error?* Verify API Key. Check `register_face_vector` logs.

### Scenario 2: Content verification
1.  **Input**: Content Image.
2.  **Process**:
    -   `FaceService` extracts faces.
    -   `FaceService` queries Pinecone.
    -   **Match Found**: `ConsentEngine` creates `ConsentRequest` in Supabase.
3.  **Debug Checkpoints**:
    -   *Match failed?* Check Similarity Threshold (default: 0.6).
    -   *DB Error?* Check Supabase connection string format.

## 6. Database Schema (Supabase)

### `identity_owners`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key (matches Pinecone ID) |
| `face_embedding` | Text | JSON string of vector (Legacy fallback) |
| `email` | String | Unique identifier |

### `content_submissions`
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Content ID |
| `content_hash` | String | SHA-256 of image (deduplication) |
| `consent_token` | String | Generated upon approval |

### `consent_requests` 
| Column | Type | Description |
| :--- | :--- | :--- |
| `status` | String | 'pending', 'approved', 'rejected' |
| `confidence_score`| Float | Match confidence from Pinecone |

## 7. Common Issues & Fixes

### A. `OperationalError: Connection timed out`
-   **Cause**: Firewall blocking port 6543/5432.
-   **Fix**: Allow outbound traffic to Supabase IPs or use a different network.

### B. `Pinecone: Unauthorized`
-   **Cause**: Invalid API configuration.
-   **Fix**: Check `PINECONE_API_KEY` and `PINECONE_INDEX` in `.env`. Ensure region matches.

### C. `ImportError: DLL load failed` (Windows)
-   **Cause**: Missing Visual C++ Redistributable.
-   **Fix**: Install "Visual C++ Build Tools" with "Desktop development with C++".

## 8. Environment Variables
```ini
DATABASE_URL="postgresql://user:pass@host:port/postgres"
PINECONE_API_KEY="sk-..."
PINECONE_INDEX="viso-ind"
```
