# Internal training demo (unofficial copy, not IG).  Build:  docker build -t ig-mirror .
# Run:  docker run -p 8080:8080 -e FINNHUB_KEY=... -e TWELVEDATA_KEY=... ig-mirror      (the keys are optional)
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    PORT=8080
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# the app writes a few small files (news icons, an unmatched-calls log), so it owns its folder
RUN useradd --create-home --uid 1000 app
COPY --chown=app:app . .
USER app

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD python3 -c "import os,urllib.request;urllib.request.urlopen('http://127.0.0.1:%s/en/'%os.environ.get('PORT','8080'),timeout=4)"

# Secrets are NOT in the image: pass FINNHUB_KEY / TWELVEDATA_KEY as environment variables at run time.
CMD ["python3", "serve.py"]
