-- Events by Emlen — starter content. Run after schema.sql.
-- These are real rows to edit in 1Panel; fill in the remaining fields there.

INSERT INTO site_settings (brand_name, contact_email, footer_tagline, copyright_text)
VALUES ('Events by Emlen', 'hello@eventsbyemlen.com',
        'Your outsourced partner for business events.',
        'Copyright © 2026 Events by Emlen | Emlen Global Limited registered in England and Wales No. 17652903')
ON CONFLICT (singleton) DO NOTHING;

INSERT INTO home_pages (hero_heading, hero_intro, hero_pills, solutions_heading, presence_heading)
VALUES ('Corporate events, fully managed — across 7 countries.',
        'Your outsourced events partner: we plan, produce and run business events end to end.',
        '["End-to-end delivery", "7+ countries", "10+ years"]'::jsonb,
        'What we deliver', 'Our presence')
ON CONFLICT (singleton) DO NOTHING;

INSERT INTO about_pages (hero_heading, services_heading)
VALUES ('About Events by Emlen', 'What we do')
ON CONFLICT (singleton) DO NOTHING;

INSERT INTO enquiry_pages (heading, intro)
VALUES ('Tell us about your event', 'Share a few details and we will come back within one working day.')
ON CONFLICT (singleton) DO NOTHING;

INSERT INTO services (slug, name, menu_label, sort_order) VALUES
  ('cxo-meetups',                    'CXO Meet-ups',                     'CXO Meet-ups',                     1),
  ('business-networking',            'Business Networking Event',        'Business Networking Event',        2),
  ('business-launch',                'Business Launch Event',            'Business Launch Event',            3),
  ('international-tours-delegations', 'International Tours & Delegations', 'International Tours & Delegations', 4),
  ('award-shows',                    'Award Shows',                      'Award Shows',                      5),
  ('venue-hotel-booking',            'Venue & Hotel Booking',            'Venue & Hotel Booking',            6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO legal_pages (slug, title, noindex) VALUES
  ('privacy-policy',          'Privacy Policy',          true),
  ('terms-and-conditions',    'Terms & Conditions',      true)
ON CONFLICT (slug) DO NOTHING;
