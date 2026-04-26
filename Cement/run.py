"""
Script to run the FastAPI development server.

Usage:
    python run.py
    
This starts the Uvicorn server with:
- Auto-reload enabled (watches for file changes)
- Accessible on 0.0.0.0:8000 (all network interfaces)
"""

import uvicorn

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
    )
