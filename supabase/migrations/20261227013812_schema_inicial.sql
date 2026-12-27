-- Esquema inicial do AEE Conecta: tipos de barreira e atendimentos.

-- Tabela de apoio: tipos de barreira (somente leitura pelo app)
create table public.tipos_barreira (
  id smallint generated always as identity primary key,
  nome text not null unique,
  descricao text not null,
  ordem smallint not null default 0
);

comment on table public.tipos_barreira is
  'Tipos de barreira usados para classificar os atendimentos.';

-- Tabela principal: atendimentos do AEE
create table public.atendimentos_aee (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  nome_estudante text not null
    check (char_length(trim(nome_estudante)) between 2 and 120),
  turma_ou_curso text not null
    check (char_length(trim(turma_ou_curso)) between 1 and 80),
  tipo_barreira_id smallint not null
    references public.tipos_barreira (id),
  recurso_acessibilidade text not null
    check (char_length(trim(recurso_acessibilidade)) between 2 and 160),
  observacoes text
    check (observacoes is null or char_length(observacoes) <= 500),
  status text not null default 'Pendente'
    check (status in ('Pendente', 'Em andamento', 'Concluído')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.atendimentos_aee is
  'Demandas de acessibilidade registradas por profissionais do AEE.';

-- Índices: lista do usuário (mais recentes primeiro) e chave estrangeira
create index atendimentos_aee_user_updated_idx
  on public.atendimentos_aee (user_id, updated_at desc);

create index atendimentos_aee_tipo_idx
  on public.atendimentos_aee (tipo_barreira_id);

-- Data de atualização gravada pelo servidor
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger atendimentos_aee_set_updated_at
  before update on public.atendimentos_aee
  for each row execute function public.set_updated_at();

-- Permissões: visitantes sem login não acessam nada;
-- usuários autenticados só recebem o necessário (o RLS filtra as linhas)
revoke all on public.tipos_barreira from anon, authenticated;
revoke all on public.atendimentos_aee from anon, authenticated;

grant select on public.tipos_barreira to authenticated;
grant select, insert, update, delete
  on public.atendimentos_aee to authenticated;

-- Row Level Security
alter table public.tipos_barreira enable row level security;
alter table public.atendimentos_aee enable row level security;

create policy "Autenticados leem tipos de barreira"
  on public.tipos_barreira for select
  to authenticated
  using (true);

create policy "Ler os próprios atendimentos"
  on public.atendimentos_aee for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Inserir os próprios atendimentos"
  on public.atendimentos_aee for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Atualizar os próprios atendimentos"
  on public.atendimentos_aee for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Excluir os próprios atendimentos"
  on public.atendimentos_aee for delete to authenticated
  using ((select auth.uid()) = user_id);
