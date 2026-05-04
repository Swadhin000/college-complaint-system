"""Local AI-like complaint prioritizer.

This module replaces external LLM usage with a simple keyword-based
analyzer so the backend can run fully offline.
"""
import logging
import re
from typing import List

logger = logging.getLogger("ccms.ai")


def _match_keywords(text: str, keywords: List[str]) -> List[str]:
    found = []
    for k in keywords:
        # match whole word or substring as reasonable
        if re.search(r"\b" + re.escape(k) + r"\b", text, re.IGNORECASE):
            found.append(k.lower())
    return found


async def analyze_complaint(title: str, description: str, category: str) -> dict:
    """Analyze complaint text and return local priority result.

    Returns a dict with keys: priority, urgency_score, ai_reasoning, ai_tags, ai_status.
    Priority values: "High", "Medium", "Low" (or "Unrated" on error).
    """
    try:
        text = " ".join([str(title or ""), str(description or ""), str(category or "")]).lower()

        high_kw = ["ragging", "harassment", "threat", "abuse"]
        medium_kw = ["electricity", "water", "hostel"]
        low_kw = ["wifi", "minor", "small", "typo", "suggestion", "inconvenience"]

        tags = []
        tags.extend(_match_keywords(text, high_kw))
        if tags:
            priority = "High"
            urgency_score = 8
            reasoning = "Contains safety-related keywords; escalate." if tags else ""
        else:
            tags = _match_keywords(text, medium_kw)
            if tags:
                priority = "Medium"
                urgency_score = 5
                reasoning = "Infrastructure-related issue detected."
            else:
                tags = _match_keywords(text, low_kw)
                if tags:
                    priority = "Low"
                    urgency_score = 2
                    reasoning = "Minor issue or service-quality problem."
                else:
                    # Default fallback: medium for ambiguous complaints
                    priority = "Low"
                    urgency_score = 2
                    reasoning = "No specific keywords found; defaulting to Low."

        # limit tags to meaningful set
        ai_tags = list(dict.fromkeys([t for t in tags]))[:5]
        return {
            "ai_status": "done",
            "priority": priority,
            "urgency_score": urgency_score,
            "ai_reasoning": reasoning,
            "ai_tags": ai_tags,
        }
    except Exception as e:
        logger.exception("Local analyze_complaint failed: %s", e)
        return {"ai_status": "failed", "priority": "Unrated", "urgency_score": 0,
                "ai_reasoning": f"Error: {str(e)[:100]}", "ai_tags": []}
