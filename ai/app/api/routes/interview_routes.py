from flask import Blueprint, request, jsonify

from app.core.logger import get_logger
from app.api.schemas.interview_schema import (
    StartInterviewSchema,
    HandleInterviewSchema,
)
from app.services.interview_service import InterviewService
from app.persistence.redis.interview_session import InterviewSessionStore
from app.core.exceptions import CustomException

logger = get_logger(__name__)

from flask import Blueprint, request, jsonify
import sys

from app.services.interview_service import InterviewService
from app.api.schemas.interview_schema import StartInterviewSchema
from app.api.dependencies import require_api_key
from app.services.report_service import ReportService
import json

interview_bp = Blueprint("interviews", __name__, url_prefix="/api/interviews")

@interview_bp.route("/start", methods=["POST"])
def start_interview():
    require_api_key()

    payload = request.get_json()
    data = StartInterviewSchema().load(payload)

    service = InterviewService()
    
    result = service.start_interview_session(data)

    interview_id = result["interview_id"]
    question = result["question"]
    question_no = result["question_no"]
    
    if question and interview_id:
        try:
            from app.api.routes.tts_routes import _pregenerate_audio_background, _pregeneration_threads, _pregeneration_lock
            cache_key = f"{interview_id}:{question_no}"
            
            with _pregeneration_lock:
                if cache_key not in _pregeneration_threads:
                    import threading
                    thread = threading.Thread(
                        target=_pregenerate_audio_background,
                        args=(interview_id, question, question_no),
                        daemon=True
                    )
                    _pregeneration_threads[cache_key] = thread
                    thread.start()
        except Exception as e:
            logger.warning(f"Failed to start pre-generation thread: {e}")

    return jsonify(
        {
            "interview_id": interview_id,
            "question": question,
            "question_index": question_no,
            "total_questions": result["total_questions"],
        }
    ), 201



@interview_bp.route("/handle", methods=["POST"])
def submit_answer():
    try:
        data = HandleInterviewSchema().load(request.json)

        service = InterviewService()
        
        response = service.handle_interview_session(data)

        if response.get("stop"):
            interview_id = str(data["interview_id"])
            report_id = data.get("report_id")
            backend_api_url = data.get("backend_api_url")

            def _finalize_report_in_background(sess_interview_id, node_report_id, node_api_url):
                import os
                import requests as _requests

                try:
                    store = InterviewSessionStore()
                    sess = store.get_session(sess_interview_id)
                    if not sess:
                        logger.warning(f"[BackgroundReport] Session not found for {sess_interview_id}")
                        return

                    import time as _time
                    report_service = ReportService()
                    scored_report = None
                    last_report_err = None
                    for attempt in range(3):
                        try:
                            scored_report = report_service.create_report(sess)
                            logger.info(f"[BackgroundReport] Report generated and saved to PostgreSQL for {sess_interview_id}")
                            break
                        except Exception as gen_err:
                            last_report_err = gen_err
                            logger.warning(
                                f"[BackgroundReport] Report generation attempt {attempt + 1}/3 failed for {sess_interview_id}: {gen_err}"
                            )
                            if attempt < 2:
                                _time.sleep(2 * (attempt + 1))

                    if scored_report is None:
                        raise last_report_err or RuntimeError("Report generation failed after 3 attempts")

                    if node_report_id:
                        base_url = (
                            node_api_url
                            or os.getenv("NODE_BACKEND_URL")
                            or "http://localhost:8000/api"
                        ).rstrip("/")
                        sync_url = f"{base_url}/update-report/{node_report_id}"
                        sync_body = {
                            "final_report": scored_report,
                            "face_analysis": sess.get("face_analysis") or (
                                scored_report.get("face_analysis") if isinstance(scored_report, dict) else {}
                            ),
                        }
                        for attempt in range(3):
                            try:
                                r = _requests.put(sync_url, json=sync_body, timeout=20)
                                if r.ok:
                                    logger.info(f"[BackgroundReport] Synced report {node_report_id} to Node backend")
                                    break
                                logger.warning(
                                    f"[BackgroundReport] Node sync attempt {attempt + 1}/3 returned {r.status_code}: {r.text[:200]}"
                                )
                            except Exception as sync_err:
                                logger.warning(f"[BackgroundReport] Node sync attempt {attempt + 1}/3 failed: {sync_err}")
                            if attempt < 2:
                                _time.sleep(1.5)
                except Exception as bg_err:
                    logger.exception(f"[BackgroundReport] Failed finalizing report for {sess_interview_id}: {bg_err}")

            import threading
            threading.Thread(
                target=_finalize_report_in_background,
                args=(interview_id, report_id, backend_api_url),
                daemon=True,
            ).start()

            return jsonify({
                "message": "Interview Finished!. Thank you for joining",
                "stop": True,
                "report_processing": True,
            })

        next_question = response.get("next_question")
        question_no = response.get("question_no")
        interview_id = data.get("interview_id")
        
        if next_question and interview_id:
            try:
                from app.api.routes.tts_routes import _pregenerate_audio_background, _pregeneration_threads, _pregeneration_lock
                cache_key = f"{interview_id}:{question_no}"
                
                with _pregeneration_lock:
                    if cache_key not in _pregeneration_threads:
                        import threading
                        thread = threading.Thread(
                            target=_pregenerate_audio_background,
                            args=(interview_id, next_question, question_no),
                            daemon=True
                        )
                        _pregeneration_threads[cache_key] = thread
                        thread.start()
            except Exception as e:
                logger.warning(f"Failed to start pre-generation thread: {e}")

        return jsonify(response)

    except Exception as e:
        raise CustomException(e,sys) 
