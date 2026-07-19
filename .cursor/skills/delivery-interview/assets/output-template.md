# @delivery-os/managed version=3.0.0
# Output template

Use the structure defined in the phase output contract and `delivery-os brief` work plan.

## Fresh post-HITL specialist input

The parent starts a fresh `delivery-interview` Task/Subagent execution and includes all three one-line JSON markers:

```text
DELEGATION_ENVELOPE_JSON: {"specialist_id":"delivery-interview","contract_hash":"sha256:<active_hash>","objective":"Record confirmed interview answer","phase_id":"<phase_id>","allowed_commands":["question_answer"]}
QUESTION_REQUEST_JSON: {"question_id":"Q-XXX","domain_id":"domain_id","prompt":"...","context":"...","options":[{"id":"option_id","label":"..."}],"allow_multiple":false,"free_text_policy":"allowed","recording_instruction":"Only delivery-interview records after authorization.","fallback_reason_required":true,"contract_hash":"sha256:<active_hash>"}
RESUMED_ANSWER_ENVELOPE_JSON: {"question_id":"Q-XXX","domain_id":"domain_id","contract_hash":"sha256:<active_hash>","selected_option_ids":["option_id"],"free_text":null,"confirmation_state":"confirmed","user_actor":"product_owner","recording_owner":"delivery-interview","interaction_mode":"ask_question","structured_ui_status":"available_representable","fallback_reason":null}
```

`confirmed_ready_to_record` is returned by authorization; it is never an input `confirmation_state`.
