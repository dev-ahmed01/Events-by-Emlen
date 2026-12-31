"""Section references for a single Upcoming Event page (multiplies: one row
per event, named in the admin)."""
SECTIONS = [
    {"section": "header", "chrome": "NAVBAR"},
    {"section": "hero", "content": ["name", "summary", "image"]},
    {"section": "details", "content": ["start_at", "location", "venue", "format"]},
    {"section": "register", "content": ["register_url"]},
    {"section": "footer", "chrome": "FOOTER"},
]
