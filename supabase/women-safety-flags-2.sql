-- More women's health warning signs for the intake (applied after women-safety-flags.sql). Any "yes" stops the exercise programme and routes to a clinician.
insert into public.rehab_safety_flags (id, context, level, sort_order) values
  ('wf_pm_bleeding', 'intake', 'urgent',    25),
  ('wf_uti',         'intake', 'urgent',    26),
  ('wf_stool_blood', 'intake', 'urgent',    27),
  ('wf_arm_swelling','intake', 'urgent',    28),
  ('wf_pelvic_pain', 'intake', 'emergency', 29)
on conflict (id) do nothing;
