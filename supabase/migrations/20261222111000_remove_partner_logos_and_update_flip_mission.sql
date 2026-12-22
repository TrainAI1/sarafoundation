UPDATE public.partners
SET is_active = false
WHERE regexp_replace(lower(name), '[^a-z]', '', 'g') IN ('farmily', 'nanade', 'nanaade');

UPDATE public.pages
SET content = jsonb_set(
  jsonb_set(
    content,
    '{mission}',
    to_jsonb('To empower women and girls across Africa by removing digital barriers, providing access to quality tech education, and creating inclusive pathways toward lifelong learning and economic independence.'::text),
    true
  ),
  '{vision}',
  to_jsonb('A digitally inclusive Africa where every woman regardless of her background or location has equal access to digital tools, knowledge, and opportunities to thrive and transform her community.'::text),
  true
)
WHERE slug = 'programs-flip';

UPDATE public.pages
SET content = jsonb_set(
  content,
  '{partners}',
  COALESCE(
    (
      SELECT jsonb_agg(partner ORDER BY position)
      FROM jsonb_array_elements(content->'partners') WITH ORDINALITY AS item(partner, position)
      WHERE COALESCE(regexp_replace(lower(partner->>'name'), '[^a-z]', '', 'g'), '')
        NOT IN ('farmily', 'nanade', 'nanaade')
    ),
    '[]'::jsonb
  ),
  true
)
WHERE slug = 'cap-recognition'
  AND jsonb_typeof(content->'partners') = 'array';

UPDATE public.pages
SET content = jsonb_set(
  content,
  '{partners}',
  COALESCE(
    (
      SELECT jsonb_agg(partner ORDER BY position)
      FROM jsonb_array_elements(content->'partners') WITH ORDINALITY AS item(partner, position)
      WHERE COALESCE(regexp_replace(lower(partner->>'name'), '[^a-z]', '', 'g'), '')
        NOT IN ('farmily', 'nanade', 'nanaade')
    ),
    '[]'::jsonb
  ),
  true
)
WHERE slug = 'partnership-organizations'
  AND jsonb_typeof(content->'partners') = 'array';

UPDATE public.pages
SET content = jsonb_set(
  content,
  '{sponsors}',
  COALESCE(
    (
      SELECT jsonb_agg(sponsor ORDER BY position)
      FROM jsonb_array_elements(content->'sponsors') WITH ORDINALITY AS item(sponsor, position)
      WHERE COALESCE(regexp_replace(lower(sponsor->>'name'), '[^a-z]', '', 'g'), '')
        NOT IN ('farmily', 'nanade', 'nanaade')
    ),
    '[]'::jsonb
  ),
  true
)
WHERE slug = 'partnership-sponsors'
  AND jsonb_typeof(content->'sponsors') = 'array';
