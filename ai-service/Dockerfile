FROM python:3.11-slim

WORKDIR /app

# Install system dependencies required by OpenCV headless & ultralytics
RUN apt-get update && apt-get install -y --no-install-recommends \
    libglib2.0-0 \
    libgomp1 \
    libgl1 \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
# Install deps, then force-replace opencv-python (GUI) with headless to avoid libxcb issues
RUN pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir --force-reinstall opencv-python-headless && \
    pip uninstall -y opencv-python || true

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
