import os

env = os.getenv("ENV", "development").lower()
is_prod = env == "production"

bind = f"{os.getenv('HOST', '0.0.0.0' if is_prod else '127.0.0.1')}:{os.getenv('PORT', '7860' if is_prod else '5000')}"
worker_class = "gthread"
workers = int(os.getenv("GUNICORN_WORKERS", "3" if is_prod else "1"))
threads = int(os.getenv("GUNICORN_THREADS", "60" if is_prod else "16"))
timeout = int(os.getenv("GUNICORN_TIMEOUT", "120"))
preload_app = False
