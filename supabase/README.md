# Supabase

Configuração e migrações do banco de dados do AEE Conecta.

- `config.jsonc`: configuração do projeto, incluindo as regras de Auth
  (cadastro por e-mail, tamanho e composição da senha).
- `migrations/`: migrações SQL versionadas, aplicadas em ordem.

Comandos principais (Supabase CLI):

```bash
npx supabase link --project-ref <ref-do-projeto>
npx supabase db push
npx supabase config push
```

A pasta `.temp/` guarda o estado local do CLI e fica fora do Git.
