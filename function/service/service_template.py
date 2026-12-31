"""Section references for a single Service detail page (multiplies: one row
per service, named in the admin — CXO events, conferences, etc.)."""
SECTIONS = [
    {"section": "header", "chrome": "NAVBAR"},
    {"section": "hero", "content": ["name", "short_desc", "featured_image"]},
    {"section": "overview", "content": ["full_desc"]},
    {"section": "highlights", "content": ["benefits"]},
    {"section": "included", "content": ["included"]},
    {"section": "process", "content": ["process"]},
    {"section": "enquiry", "chrome": "ENQUIRY_FORM"},
    {"section": "footer", "chrome": "FOOTER"},
]
