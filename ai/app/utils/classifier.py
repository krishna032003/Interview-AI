import os
from google import genai
from google.genai import types
from app.core.logger import get_logger

logger = get_logger(__name__)

def classify_candidate(resume_text: str) -> str:
    """
    Classifies a candidate's experience level based on their resume text.

    Args:
        resume_text: The text content of the candidate's resume.

    Returns:
        A string indicating the level: 'beginner', 'intermediate', or 'advanced'.
    """
    prompt = f"""
Analyze the following resume text and classify the candidate's experience level.
Your response must be one of these three words ONLY: 'beginner', 'intermediate', 'advanced'.

- 'beginner': 0-2 years of experience, familiar with concepts but limited practical application.
- 'intermediate': 2-5 years of experience, solid practical skills, has worked on multiple projects.
- 'advanced': 5+ years of experience, deep expertise, leadership, or architectural skills.

Do not provide any explanation or other text.

Resume Text:
---
{resume_text}
---

Classification:"""

    try:
        api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
        if not api_key:
            logger.warning("GEMINI_API_KEY is not configured. Falling back to intermediate level.")
            return "intermediate"

        client = genai.Client(api_key=api_key, http_options=types.HttpOptions(timeout=15_000))
        
        from app.core.config import settings
        model_name = getattr(settings, "GEMINI_MODEL", "gemini-3.1-flash-lite")
        
        cfg_kwargs = {"temperature": 0.1}
        if "3.5" not in model_name and "latest" not in model_name:
            cfg_kwargs["thinking_config"] = types.ThinkingConfig(thinking_budget=0)
        response = client.models.generate_content(
            model=model_name,
            contents=prompt,
            config=types.GenerateContentConfig(**cfg_kwargs),
        )
        level = response.text.strip().lower().replace("'", "")
        return level if level in ['beginner', 'intermediate', 'advanced'] else 'intermediate'
    except Exception as e:
        logger.error(f"Error during candidate classification: {type(e).__name__} - {str(e)}")
        return 'intermediate'
