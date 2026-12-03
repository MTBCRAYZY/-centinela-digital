-- Older reports retain their existing reporter and school fields.
alter table public.reports add column if not exists school_context boolean;
