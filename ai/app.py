"""Hugging Face Spaces (Gradio SDK) entrypoint exposing both the Gradio status UI and Flask APIs."""

import os
import sys
from pathlib import Path

# Disable Gradio Node SSR so it does not pre-bind port 7860 before uvicorn starts.
os.environ["GRADIO_SSR_MODE"] = "false"

ROOT_DIR = Path(__file__).resolve().parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from a2wsgi import WSGIMiddleware
from fastapi import FastAPI
import gradio as gr
import uvicorn

try:
    import spaces
except ImportError:
    spaces = None

from app.main import create_app

flask_app = create_app()
flask_asgi = WSGIMiddleware(flask_app)


def _ping_engine() -> str:
    return "Interview AI Flask engine is online."


if spaces is not None:
    _ping_engine = spaces.GPU(_ping_engine)

with gr.Blocks(title="Interview AI Engine") as demo:
    gr.Markdown(
        "# Interview AI Engine\n"
        "The Interview AI backend is running.\n\n"
        "- Health check: `/health/live`\n"
        "- API ping: `/api/ping`\n"
        "- Interview API prefix: `/api/*`"
    )
    status_btn = gr.Button("Check Engine Status")
    status_out = gr.Textbox(label="Status", interactive=False)
    status_btn.click(fn=_ping_engine, inputs=[], outputs=status_out)

gradio_app = gr.mount_gradio_app(FastAPI(title="Interview AI Engine"), demo, path="/")


def _is_flask_path(path: str) -> bool:
    return (
        path == "/api"
        or path.startswith("/api/")
        or path == "/health"
        or path.startswith("/health/")
    )


async def app(scope, receive, send):
    """Forward /api* and /health* directly to Flask without stripping prefixes."""
    if scope.get("type") == "http" and _is_flask_path(scope.get("path", "")):
        await flask_asgi(scope, receive, send)
        return
    await gradio_app(scope, receive, send)


if __name__ == "__main__":
    port = int(os.getenv("PORT", "7860"))
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="info")
