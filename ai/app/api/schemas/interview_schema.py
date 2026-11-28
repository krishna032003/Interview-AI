from marshmallow import EXCLUDE, Schema, fields, validates, ValidationError


class StartInterviewSchema(Schema):
    candidate_id = fields.UUID(required=True)
    resume_id = fields.UUID(required=True)
    campaign_id = fields.Str(required=True)
    role = fields.Str(required=True)
    pass_threshold = fields.Integer(load_default=65)
    number_of_questions = fields.Integer(load_default=None, allow_none=True)

    @validates("role")
    def validate_role(self, value, **kwargs):
        if not value.strip():
            raise ValidationError("Role cannot be empty")

    @validates("pass_threshold")
    def validate_pass_threshold(self, value, **kwargs):
        if not (0 <= value <= 100):
            raise ValidationError("pass_threshold must be between 0 and 100")

    @validates("number_of_questions")
    def validate_number_of_questions(self, value, **kwargs):
        if value is not None and not (1 <= value <= 20):
            raise ValidationError("number_of_questions must be between 1 and 20")


class HandleInterviewSchema(Schema):
    class Meta:
        unknown = EXCLUDE

    interview_id = fields.UUID(required=True)
    answer = fields.Str(required=True, allow_none=False)
    report_id = fields.Str(required=False, load_default=None, allow_none=True)
    backend_api_url = fields.Str(required=False, load_default=None, allow_none=True)

    @validates("answer")
    def validate_answer(self, value, **kwargs):
        if value is None:
            raise ValidationError("Answer is required")

