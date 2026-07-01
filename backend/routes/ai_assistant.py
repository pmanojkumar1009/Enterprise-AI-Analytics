from flask import Blueprint, jsonify, request
from services.ai_assistant_service import get_business_insights, ask_question
from auth.decorators import role_required

ai_assistant_bp = Blueprint("ai_assistant", __name__)


@ai_assistant_bp.route("/insights")
@role_required(["Viewer", "Analyst", "Admin", "Super Admin"])
def insights():
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        get_business_insights(
            state,
            category,
            date_range,
        )
    )


@ai_assistant_bp.route("/ask")
@role_required(["Analyst", "Admin", "Super Admin"])
def ask():
    question = request.args.get("question", "")
    state = request.args.get("state", "All")
    category = request.args.get("category", "All")
    date_range = request.args.get("dateRange", "All Time")

    return jsonify(
        {
            "answer": ask_question(
                question,
                state,
                category,
                date_range,
            )
        }
    )
