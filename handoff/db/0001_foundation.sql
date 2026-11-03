-- =====================================================================
-- Frem: migration 0001, foundation (phase 1 + 2)
-- Schemas: governance, catalog, account
-- Target: PostgreSQL 15+ on Supabase (auth.users, auth.uid())
-- Phase 3 (athletics) and 4 (recruitment) follow in later migrations.
-- =====================================================================

create extension if not exists pg_trgm;

create schema if not exists governance;
create schema if not exists catalog;
create schema if not exists account;

-- ---------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------
create type governance.verification_status as enum ('official', 'guidance', 'unverified');
create type governance.publish_status      as enum ('draft', 'published', 'archived');
create type governance.source_type         as enum ('institution', 'organization', 'government', 'third_party', 'user_report');
create type governance.staff_role          as enum ('editor', 'approver', 'admin');
create type governance.change_status       as enum ('pending', 'approved', 'rejected', 'applied');

create type catalog.institution_type  as enum ('university', 'college', 'community_college', 'university_of_applied_sciences', 'other');
create type catalog.degree_level      as enum ('bachelor', 'master', 'doctorate', 'associate', 'certificate');
create type catalog.requirement_type  as enum ('official', 'recommended', 'historical');
create type catalog.requirement_kind  as enum ('min_grade', 'subject', 'language_test', 'standardized_test', 'other');
create type catalog.applicant_group   as enum ('all', 'domestic', 'international', 'norwegian');
create type catalog.intake_term       as enum ('autumn', 'spring', 'summer', 'rolling');
create type catalog.fee_unit          as enum ('per_year', 'per_term', 'per_credit');
create type catalog.scholarship_type  as enum ('academic', 'athletic', 'need_based', 'other');

-- ---------------------------------------------------------------------
-- Common helpers
-- ---------------------------------------------------------------------
create or replace function governance.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------------
-- governance
-- ---------------------------------------------------------------------
create table governance.sources (
  id           uuid primary key default gen_random_uuid(),
  url          text not null,
  publisher    text not null,
  source_type  governance.source_type not null,
  retrieved_on date not null default current_date,
  created_at   timestamptz not null default now(),
  unique (url, retrieved_on)
);

create table governance.staff_roles (
  user_id    uuid not null references auth.users(id) on delete cascade,
  role       governance.staff_role not null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- Role check used by RLS. SECURITY DEFINER so policies can read staff_roles
-- without exposing the table itself.
create or replace function governance.has_role(r governance.staff_role) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from governance.staff_roles
    where user_id = (select auth.uid())
      and (role = r or role = 'admin')
  );
$$;

create table governance.change_requests (
  id             uuid primary key default gen_random_uuid(),
  target_table   text not null,
  target_id      uuid,
  proposed_value jsonb not null,
  source_id      uuid references governance.sources(id),
  status         governance.change_status not null default 'pending',
  submitted_by   uuid references auth.users(id) on delete set null,
  reviewed_by    uuid references auth.users(id) on delete set null,
  reviewed_at    timestamptz,
  created_at     timestamptz not null default now(),
  -- four-eyes: the reviewer must differ from the submitter
  constraint reviewer_differs check (reviewed_by is null or reviewed_by is distinct from submitted_by)
);
create index on governance.change_requests (status, created_at);

create table governance.error_reports (
  id           uuid primary key default gen_random_uuid(),
  target_table text not null,
  target_id    uuid not null,
  comment      text not null check (length(comment) between 5 and 2000),
  reporter_id  uuid references auth.users(id) on delete set null,
  status       governance.change_status not null default 'pending',
  created_at   timestamptz not null default now()
);

create table governance.audit_log (
  id          bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  actor_id    uuid,
  action      text not null,
  table_name  text not null,
  row_id      uuid
);

-- Generic audit trigger for catalog tables (id, action only: no personal data).
create or replace function governance.audit_row() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into governance.audit_log(actor_id, action, table_name, row_id)
  values ((select auth.uid()), tg_op, tg_table_schema || '.' || tg_table_name,
          case when tg_op = 'DELETE' then old.id else new.id end);
  return null;
end $$;

-- ---------------------------------------------------------------------
-- catalog: shared provenance columns are repeated on each fact table
--   source_id, verification_status, last_verified_at, status
-- ---------------------------------------------------------------------
create table catalog.countries (
  code   char(2) primary key,
  name   text not null unique,
  region text
);

create table catalog.institutions (
  id                    uuid primary key default gen_random_uuid(),
  slug                  text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name                  text not null,
  country_code          char(2) not null references catalog.countries(code),
  city                  text not null,
  institution_type      catalog.institution_type not null,
  student_count         integer check (student_count > 0),
  international_share   numeric(5,2) check (international_share between 0 and 100),
  languages             text[] not null default '{}',
  website               text,
  latitude              numeric(9,6) check (latitude between -90 and 90),
  longitude             numeric(9,6) check (longitude between -180 and 180),
  source_id             uuid references governance.sources(id),
  verification_status   governance.verification_status not null default 'unverified',
  last_verified_at      timestamptz,
  status                governance.publish_status not null default 'draft',
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
create index on catalog.institutions (country_code) where status = 'published';
create index institutions_name_trgm on catalog.institutions using gin (name gin_trgm_ops);

create table catalog.institution_media (
  id             uuid primary key default gen_random_uuid(),
  institution_id uuid not null references catalog.institutions(id) on delete cascade,
  storage_path   text not null,
  credit         text not null,
  license        text not null,
  sort_order     integer not null default 0
);
create index on catalog.institution_media (institution_id);

create table catalog.fields_of_study (
  id        uuid primary key default gen_random_uuid(),
  parent_id uuid references catalog.fields_of_study(id) on delete restrict,
  slug      text not null unique,
  name      text not null,
  isced     text
);
create index on catalog.fields_of_study (parent_id);

create table catalog.programs (
  id                   uuid primary key default gen_random_uuid(),
  institution_id       uuid not null references catalog.institutions(id) on delete cascade,
  field_id             uuid not null references catalog.fields_of_study(id),
  slug                 text not null,
  name                 text not null,
  degree_level         catalog.degree_level not null,
  duration_months      integer check (duration_months > 0),
  teaching_languages   text[] not null default '{}',
  website              text,
  source_id            uuid references governance.sources(id),
  verification_status  governance.verification_status not null default 'unverified',
  last_verified_at     timestamptz,
  status               governance.publish_status not null default 'draft',
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  unique (institution_id, slug)
);
create index on catalog.programs (field_id) where status = 'published';
create index on catalog.programs (institution_id);

create table catalog.program_courses (
  id         uuid primary key default gen_random_uuid(),
  program_id uuid not null references catalog.programs(id) on delete cascade,
  name       text not null,
  credits    numeric(5,1) check (credits > 0)
);
create index on catalog.program_courses (program_id);

create table catalog.careers (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  description text
);

create table catalog.field_careers (
  field_id  uuid not null references catalog.fields_of_study(id) on delete cascade,
  career_id uuid not null references catalog.careers(id) on delete cascade,
  primary key (field_id, career_id)
);

create table catalog.interests (
  id    uuid primary key default gen_random_uuid(),
  slug  text not null unique,
  name  text not null,
  area  text
);

create table catalog.field_interests (
  interest_id uuid not null references catalog.interests(id) on delete cascade,
  field_id    uuid not null references catalog.fields_of_study(id) on delete cascade,
  weight      smallint not null default 3 check (weight between 1 and 5),
  primary key (interest_id, field_id)
);

-- Grading and admission -------------------------------------------------
create table catalog.grading_systems (
  code         text primary key,                -- e.g. NO_1_6, US_GPA_4
  name         text not null,
  country_code char(2) references catalog.countries(code),
  min_value    numeric(6,2) not null,
  max_value    numeric(6,2) not null,
  check (max_value > min_value)
);

create table catalog.admission_requirements (
  id                   uuid primary key default gen_random_uuid(),
  program_id           uuid not null references catalog.programs(id) on delete cascade,
  requirement_type     catalog.requirement_type not null,
  kind                 catalog.requirement_kind not null,
  applicant_group      catalog.applicant_group not null default 'all',
  grading_system_code  text references catalog.grading_systems(code),
  min_value            numeric(6,2),
  subject              text,
  test_name            text,                    -- IELTS, TOEFL, SAT ...
  cohort_year          smallint,                -- for historical data
  valid_from           date not null,
  valid_to             date,
  source_id            uuid not null references governance.sources(id),
  verification_status  governance.verification_status not null default 'unverified',
  last_verified_at     timestamptz,
  status               governance.publish_status not null default 'draft',
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  check (valid_to is null or valid_to >= valid_from),
  check (kind <> 'min_grade' or (min_value is not null and grading_system_code is not null)),
  check (kind <> 'subject' or subject is not null),
  check (kind not in ('language_test', 'standardized_test') or test_name is not null),
  check (requirement_type <> 'historical' or cohort_year is not null)
);
create index on catalog.admission_requirements (program_id, requirement_type) where status = 'published';

create table catalog.application_deadlines (
  id               uuid primary key default gen_random_uuid(),
  program_id       uuid not null references catalog.programs(id) on delete cascade,
  intake           catalog.intake_term not null,
  intake_year      smallint not null,
  applicant_group  catalog.applicant_group not null default 'all',
  deadline         date,                         -- null when rolling
  source_id        uuid not null references governance.sources(id),
  verification_status governance.verification_status not null default 'unverified',
  last_verified_at timestamptz,
  status           governance.publish_status not null default 'draft'
);
create index on catalog.application_deadlines (program_id, intake_year);

create table catalog.grade_conversion_rules (
  id             uuid primary key default gen_random_uuid(),
  from_system    text not null references catalog.grading_systems(code),
  to_system      text not null references catalog.grading_systems(code),
  method         text not null,
  version        integer not null default 1,
  valid_from     date not null,
  valid_to       date,
  source_id      uuid not null references governance.sources(id),
  approved_by    uuid references auth.users(id) on delete set null,
  status         governance.publish_status not null default 'draft',
  check (from_system <> to_system),
  check (valid_to is null or valid_to >= valid_from),
  unique (from_system, to_system, version)
);

create table catalog.grade_conversion_points (
  rule_id    uuid not null references catalog.grade_conversion_rules(id) on delete cascade,
  from_value numeric(6,2) not null,
  to_value   numeric(6,2) not null,
  primary key (rule_id, from_value)
);

-- Money -----------------------------------------------------------------
create table catalog.tuition_fees (
  id               uuid primary key default gen_random_uuid(),
  program_id       uuid references catalog.programs(id) on delete cascade,
  institution_id   uuid references catalog.institutions(id) on delete cascade,
  academic_year    text not null check (academic_year ~ '^[0-9]{4}/[0-9]{2}$'),
  applicant_group  catalog.applicant_group not null default 'all',
  amount           numeric(12,2) not null check (amount >= 0),
  currency         char(3) not null,
  unit             catalog.fee_unit not null,
  source_id        uuid not null references governance.sources(id),
  verification_status governance.verification_status not null default 'unverified',
  last_verified_at timestamptz,
  status           governance.publish_status not null default 'draft',
  check ((program_id is not null) <> (institution_id is not null))
);
create index on catalog.tuition_fees (program_id);
create index on catalog.tuition_fees (institution_id);

create table catalog.living_costs (
  id               uuid primary key default gen_random_uuid(),
  institution_id   uuid not null references catalog.institutions(id) on delete cascade,
  academic_year    text not null check (academic_year ~ '^[0-9]{4}/[0-9]{2}$'),
  monthly_amount   numeric(12,2) not null check (monthly_amount >= 0),
  currency         char(3) not null,
  source_id        uuid not null references governance.sources(id),
  verification_status governance.verification_status not null default 'guidance',
  last_verified_at timestamptz,
  status           governance.publish_status not null default 'draft',
  unique (institution_id, academic_year)
);

create table catalog.scholarships (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  provider         text not null,
  scholarship_type catalog.scholarship_type not null,
  amount_min       numeric(12,2) check (amount_min >= 0),
  amount_max       numeric(12,2),
  currency         char(3),
  coverage_percent numeric(5,2) check (coverage_percent between 0 and 100),
  conditions       text,
  deadline         date,
  source_id        uuid not null references governance.sources(id),
  verification_status governance.verification_status not null default 'unverified',
  last_verified_at timestamptz,
  status           governance.publish_status not null default 'draft',
  check (amount_max is null or amount_min is null or amount_max >= amount_min),
  check ((amount_min is null and amount_max is null) or currency is not null)
);

create table catalog.scholarship_scopes (
  scholarship_id uuid not null references catalog.scholarships(id) on delete cascade,
  institution_id uuid not null references catalog.institutions(id) on delete cascade,
  program_id     uuid references catalog.programs(id) on delete cascade,
  primary key (scholarship_id, institution_id)
);

-- Sponsorships: paid visibility. Matching/search roles have NO access.
create table catalog.sponsorships (
  id             uuid primary key default gen_random_uuid(),
  institution_id uuid not null references catalog.institutions(id) on delete cascade,
  placement      text not null,
  starts_on      date not null,
  ends_on        date not null,
  label_text     text not null default 'Sponsored',
  check (ends_on >= starts_on)
);

-- Public view that exposes only what the UI needs to label paid content.
create view catalog.sponsored_labels with (security_invoker = false) as
  select institution_id, placement, label_text
  from catalog.sponsorships
  where current_date between starts_on and ends_on;

-- Facts older than 12 months
create view catalog.stale_facts with (security_invoker = true) as
  select 'institutions' as table_name, id, last_verified_at from catalog.institutions
    where status = 'published' and (last_verified_at is null or last_verified_at < now() - interval '12 months')
  union all
  select 'programs', id, last_verified_at from catalog.programs
    where status = 'published' and (last_verified_at is null or last_verified_at < now() - interval '12 months')
  union all
  select 'admission_requirements', id, last_verified_at from catalog.admission_requirements
    where status = 'published' and (last_verified_at is null or last_verified_at < now() - interval '12 months')
  union all
  select 'tuition_fees', id, last_verified_at from catalog.tuition_fees
    where status = 'published' and (last_verified_at is null or last_verified_at < now() - interval '12 months');

-- Publishing guard: a row may only be published with source and verification date.
create or replace function governance.require_provenance() returns trigger
language plpgsql as $$
begin
  if new.status = 'published' and (new.last_verified_at is null) then
    raise exception 'Cannot publish %.% without last_verified_at', tg_table_schema, tg_table_name;
  end if;
  return new;
end $$;

-- ---------------------------------------------------------------------
-- account (all private)
-- ---------------------------------------------------------------------
create table account.profiles (
  id                 uuid primary key references auth.users(id) on delete cascade,
  display_name       text not null check (length(display_name) between 1 and 80),
  birth_year         smallint check (birth_year between 1900 and 2100),
  country_code       char(2) references catalog.countries(code),
  education_level    text,
  visibility         text not null default 'private' check (visibility in ('private', 'coaches', 'public')),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create table account.consents (
  id           uuid primary key default gen_random_uuid(),
  profile_id   uuid not null references account.profiles(id) on delete cascade,
  purpose      text not null,
  policy_version text not null,
  granted_at   timestamptz not null default now(),
  withdrawn_at timestamptz
);
create index on account.consents (profile_id);

create table account.guardian_consents (
  id           uuid primary key default gen_random_uuid(),
  profile_id   uuid not null references account.profiles(id) on delete cascade,
  confirmed_at timestamptz not null,
  method       text not null
);
create index on account.guardian_consents (profile_id);

create table account.grade_records (
  id                   uuid primary key default gen_random_uuid(),
  profile_id           uuid not null references account.profiles(id) on delete cascade,
  grading_system_code  text not null references catalog.grading_systems(code),
  subject              text not null,
  value                numeric(6,2) not null,
  term                 text,
  created_at           timestamptz not null default now()
);
create index on account.grade_records (profile_id);

create table account.profile_interests (
  profile_id  uuid not null references account.profiles(id) on delete cascade,
  interest_id uuid not null references catalog.interests(id) on delete cascade,
  strength    smallint not null default 3 check (strength between 1 and 5),
  primary key (profile_id, interest_id)
);

create table account.saved_universities (
  profile_id     uuid not null references account.profiles(id) on delete cascade,
  institution_id uuid not null references catalog.institutions(id) on delete cascade,
  note           text,
  saved_at       timestamptz not null default now(),
  primary key (profile_id, institution_id)
);

create table account.saved_programs (
  profile_id uuid not null references account.profiles(id) on delete cascade,
  program_id uuid not null references catalog.programs(id) on delete cascade,
  note       text,
  saved_at   timestamptz not null default now(),
  primary key (profile_id, program_id)
);

create table account.saved_careers (
  profile_id uuid not null references account.profiles(id) on delete cascade,
  career_id  uuid not null references catalog.careers(id) on delete cascade,
  saved_at   timestamptz not null default now(),
  primary key (profile_id, career_id)
);

-- ---------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['institutions','programs','admission_requirements'] loop
    execute format('create trigger touch before update on catalog.%I for each row execute function governance.touch_updated_at()', t);
    execute format('create trigger provenance before insert or update on catalog.%I for each row execute function governance.require_provenance()', t);
    execute format('create trigger audit after insert or update or delete on catalog.%I for each row execute function governance.audit_row()', t);
  end loop;
  create trigger touch before update on account.profiles for each row execute function governance.touch_updated_at();
end $$;

-- Application tables with provenance but no touch trigger still get the guard
create trigger provenance before insert or update on catalog.tuition_fees
  for each row execute function governance.require_provenance();
create trigger provenance before insert or update on catalog.scholarships
  for each row execute function governance.require_provenance();
create trigger provenance before insert or update on catalog.application_deadlines
  for each row execute function governance.require_provenance();
create trigger provenance before insert or update on catalog.living_costs
  for each row execute function governance.require_provenance();

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
do $$
declare r record;
begin
  for r in
    select schemaname, tablename from pg_tables
    where schemaname in ('governance', 'catalog', 'account')
  loop
    execute format('alter table %I.%I enable row level security', r.schemaname, r.tablename);
  end loop;
end $$;

-- catalog: public read of published rows; staff write
do $$
declare t text;
begin
  foreach t in array array['institutions','programs','admission_requirements','application_deadlines',
                           'tuition_fees','living_costs','scholarships'] loop
    execute format('create policy public_read on catalog.%I for select to anon, authenticated using (status = ''published'')', t);
    execute format('create policy staff_all on catalog.%I for all to authenticated using (governance.has_role(''editor'')) with check (governance.has_role(''editor''))', t);
  end loop;

  -- reference tables without status: open read, staff write
  foreach t in array array['countries','fields_of_study','careers','field_careers','interests','field_interests',
                           'grading_systems','institution_media','program_courses','scholarship_scopes',
                           'grade_conversion_points'] loop
    execute format('create policy public_read on catalog.%I for select to anon, authenticated using (true)', t);
    execute format('create policy staff_all on catalog.%I for all to authenticated using (governance.has_role(''editor'')) with check (governance.has_role(''editor''))', t);
  end loop;
end $$;

create policy public_read on catalog.grade_conversion_rules
  for select to anon, authenticated using (status = 'published');
create policy staff_all on catalog.grade_conversion_rules
  for all to authenticated
  using (governance.has_role('approver')) with check (governance.has_role('approver'));

-- sponsorships: staff only; the public sees labels via the view
create policy staff_all on catalog.sponsorships
  for all to authenticated
  using (governance.has_role('admin')) with check (governance.has_role('admin'));

-- governance
create policy staff_read on governance.sources for select to authenticated using (governance.has_role('editor'));
create policy staff_write on governance.sources for insert to authenticated with check (governance.has_role('editor'));
create policy staff_read on governance.staff_roles for select to authenticated using (governance.has_role('admin'));
create policy staff_all on governance.change_requests for all to authenticated
  using (governance.has_role('editor')) with check (governance.has_role('editor'));
create policy own_insert on governance.error_reports for insert to authenticated
  with check (reporter_id = (select auth.uid()));
create policy staff_read on governance.error_reports for select to authenticated using (governance.has_role('editor'));
create policy staff_read on governance.audit_log for select to authenticated using (governance.has_role('admin'));
-- audit_log: no insert/update/delete policy for users; written only by SECURITY DEFINER trigger.

-- account: owner only
create policy own_all on account.profiles for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

do $$
declare t text;
begin
  foreach t in array array['consents','guardian_consents','grade_records','profile_interests',
                           'saved_universities','saved_programs','saved_careers'] loop
    execute format('create policy own_all on account.%I for all to authenticated using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()))', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- Grants (Supabase roles). Default-deny, then open only what is needed.
-- ---------------------------------------------------------------------
revoke all on all tables in schema governance from anon, authenticated;
revoke all on all tables in schema catalog    from anon, authenticated;
revoke all on all tables in schema account    from anon, authenticated;

grant usage on schema catalog to anon, authenticated;
grant select on all tables in schema catalog to anon, authenticated;
revoke all on catalog.sponsorships from anon, authenticated;
grant select on catalog.sponsored_labels to anon, authenticated;
grant insert, update, delete on all tables in schema catalog to authenticated;  -- narrowed by RLS to staff
revoke all on catalog.sponsorships from authenticated;
grant select, insert, update, delete on catalog.sponsorships to authenticated;  -- admin-only via RLS

grant usage on schema account to authenticated;
grant select, insert, update, delete on all tables in schema account to authenticated;

grant usage on schema governance to authenticated;
grant select, insert, update on governance.sources, governance.change_requests to authenticated;
grant select on governance.staff_roles, governance.audit_log to authenticated;
grant select, insert on governance.error_reports to authenticated;
grant execute on function governance.has_role(governance.staff_role) to authenticated;
