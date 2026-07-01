import re
from email_validator import validate_email, EmailNotValidError


def validate_registration(data):

    required_fields = [
        "first_name",
        "last_name",
        "email",
        "phone_number",
        "password",
    ]

    for field in required_fields:
        value = data.get(field)

        if value is None or str(value).strip() == "":
            return (
                False,
                f"{field.replace('_', ' ').title()} is required."
            )

    try:
        validate_email(data["email"])
    except EmailNotValidError as e:
        return False, str(e)

    phone = str(data["phone_number"]).strip()

    if not phone.isdigit():
        return False, "Phone number must contain only digits."

    if len(phone) != 10:
        return False, "Phone number must contain exactly 10 digits."

    password = data["password"]

    if len(password) < 8:
        return False, "Password must be at least 8 characters long."

    if not re.search(r"[A-Z]", password):
        return False, "Password must contain at least one uppercase letter."

    if not re.search(r"[a-z]", password):
        return False, "Password must contain at least one lowercase letter."

    if not re.search(r"\d", password):
        return False, "Password must contain at least one number."

    return True, ""