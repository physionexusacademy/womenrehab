-- Women's health safety questions: extra warning signs for the intake and for the daily feedback (applied after the four parts).
-- Same rule as every other flag: any "yes" stops the exercise programme and routes the woman to a clinical check; nothing here diagnoses.
insert into public.rehab_safety_flags (id, context, level, sort_order) values
  ('wf_bleeding',  'intake',   'urgent',    20),
  ('wf_wound',     'intake',   'urgent',    21),
  ('wf_urine',     'intake',   'urgent',    22),
  ('wf_bulge',     'intake',   'urgent',    23),
  ('wf_pregnancy', 'intake',   'emergency', 24),
  ('wf_fb_bleeding','feedback','urgent',    20),
  ('wf_fb_wound',  'feedback', 'urgent',    21),
  ('wf_fb_bulge',  'feedback', 'urgent',    22)
on conflict (id) do nothing;
