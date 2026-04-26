.PHONY: help install-backend install-frontend dev-backend dev-frontend dev clean

help:
	@echo ""
	@echo "  Virtual Materials Lab — Available Commands"
	@echo "  ----------------------------------------"
	@echo "  make install-backend    Install Python dependencies in venv"
	@echo "  make install-frontend   Install Node dependencies"
	@echo "  make dev-backend        Start FastAPI server (port 8000)"
	@echo "  make dev-frontend       Start React/Vite server (port 5173)"
	@echo "  make clean              Remove venv, node_modules, caches"
	@echo ""

install-backend:
	cd Cement && python3 -m venv venv && \
	source venv/bin/activate && \
	pip install --upgrade pip && \
	pip install -r ../requirements.txt
	@echo "✅ Backend dependencies installed"

install-frontend:
	cd concrete-lab && npm install
	@echo "✅ Frontend dependencies installed"

dev-backend:
	cd Cement && source venv/bin/activate && python3 run.py

dev-frontend:
	cd concrete-lab && npm run dev

clean:
	rm -rf Cement/venv
	rm -rf Cement/__pycache__
	rm -rf Cement/app/__pycache__
	rm -rf Cement/app/routers/__pycache__
	rm -rf concrete-lab/node_modules
	rm -rf concrete-lab/dist
	@echo "🧹 Cleaned up build artifacts"
