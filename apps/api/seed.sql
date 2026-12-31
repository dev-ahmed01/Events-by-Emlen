-- Events by Emlen — starter content. Run after schema.sql.
-- These are real rows to edit in 1Panel; fill in the remaining fields there.

INSERT INTO site_settings (brand_name, contact_email, footer_tagline, copyright_text)
VALUES ('Events by Emlen', 'hello@eventsbyemlen.com',
        'Your outsourced partner for business events.',
        'Copyright © 2026 Events by Emlen | Emlen Global Limited registered in England and Wales No. 17652903')
ON CONFLICT (singleton) DO NOTHING;

-- Fields left NULL fall back to the approved design default; set a field to
-- override it. hero_intro here demonstrates a live edit from the database.
INSERT INTO home_pages (hero_intro)
VALUES ('Edited from the database — your outsourced events partner across 7 countries, end to end.')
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
