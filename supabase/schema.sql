-- Run this once in your Supabase project's SQL editor (Database > SQL Editor).

-- 1. Table that holds ALL of the site's text content as a single JSON blob.
create table if not exists site_content (
  id int primary key,
  content jsonb not null,
  updated_at timestamptz default now()
);

-- Seed row 1 so the site has something to read on first load.
-- (The admin dashboard will overwrite this the first time you hit "Save changes".)
insert into site_content (id, content)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

alter table site_content enable row level security;

-- Anyone (including logged-out visitors) can READ the content —
-- this is what makes the public portfolio page work.
create policy "Public can read site content"
  on site_content for select
  using (true);

-- Only a signed-in user (you, the admin) can UPDATE it.
create policy "Authenticated users can update site content"
  on site_content for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can insert site content"
  on site_content for insert
  with check (auth.role() = 'authenticated');


-- 2. Storage bucket for uploaded images.
-- Create this bucket from the Supabase dashboard: Storage > New bucket
--   name: portfolio-images
--   public: ON  (so images load on your live site without extra auth)
--
-- Then run these policies so only you (signed in) can upload/replace/delete,
-- while anyone can view the images:

create policy "Public can view portfolio images"
  on storage.objects for select
  using (bucket_id = 'portfolio-images');

create policy "Authenticated users can upload portfolio images"
  on storage.objects for insert
  with check (bucket_id = 'portfolio-images' and auth.role() = 'authenticated');

create policy "Authenticated users can update portfolio images"
  on storage.objects for update
  using (bucket_id = 'portfolio-images' and auth.role() = 'authenticated');

create policy "Authenticated users can delete portfolio images"
  on storage.objects for delete
  using (bucket_id = 'portfolio-images' and auth.role() = 'authenticated');
