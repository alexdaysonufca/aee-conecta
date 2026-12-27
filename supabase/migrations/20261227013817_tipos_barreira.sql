-- Dados de referência: os cinco tipos de barreira usados no app.

insert into public.tipos_barreira (nome, descricao, ordem) values
  ('Comunicacional',
   'Dificulta expressar ou receber mensagens e informações', 1),
  ('Pedagógica',
   'Práticas, materiais ou avaliações que ignoram a diversidade', 2),
  ('Tecnológica',
   'Falta de tecnologia assistiva ou de recursos digitais acessíveis', 3),
  ('Arquitetônica',
   'Obstáculos físicos em edificações e espaços', 4),
  ('Atitudinal',
   'Atitudes ou comportamentos que prejudicam a participação', 5);
