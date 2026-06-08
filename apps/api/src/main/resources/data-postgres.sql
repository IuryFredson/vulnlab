insert into lab_users (username, display_name, role)
values
  ('alice', 'Alice Analyst', 'USER'),
  ('bob', 'Bob Builder', 'USER'),
  ('admin', 'Ada Admin', 'ADMIN')
on conflict (username) do nothing;
