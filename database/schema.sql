create extension if not exists pgcrypto;

create table if not exists public.categories (
  id bigserial primary key,
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.books (
  id bigserial primary key,
  category_id bigint references public.categories(id) on delete set null,
  title text not null,
  author text not null,
  description text,
  isbn text unique,
  price numeric(10, 2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  cover_url text,
  publisher text,
  pages integer check (pages is null or pages > 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  cep text not null,
  street text not null,
  number text not null,
  complement text,
  neighborhood text not null,
  city text not null,
  state text,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  address_id uuid references public.addresses(id) on delete set null,
  status text not null default 'processing'
    check (status in ('processing', 'paid', 'shipped', 'delivered', 'cancelled')),
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  shipping_fee numeric(10, 2) not null default 0 check (shipping_fee >= 0),
  total numeric(10, 2) not null check (total >= 0),
  created_at timestamptz not null default now()
);

-- Tabelas acima já existem !

create table if not exists public.order_items (
  id bigserial primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  book_id bigint not null references public.books(id) on delete restrict,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  total numeric(10, 2) not null check (total >= 0)
);

create index if not exists books_category_id_idx on public.books(category_id);
create index if not exists books_active_idx on public.books(active);
create index if not exists addresses_user_id_idx on public.addresses(user_id);
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists order_items_order_id_idx on public.order_items(order_id);

alter table public.categories enable row level security;
alter table public.books enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
on public.categories for select
using (true);

drop policy if exists "Public can read active books" on public.books;
create policy "Public can read active books"
on public.books for select
using (active = true);

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select
using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
on public.profiles for insert
with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can manage own addresses" on public.addresses;
create policy "Users can manage own addresses"
on public.addresses for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can read own orders" on public.orders;
create policy "Users can read own orders"
on public.orders for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own orders" on public.orders;
create policy "Users can insert own orders"
on public.orders for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can read own order items" on public.order_items;
create policy "Users can read own order items"
on public.order_items for select
using (
  exists (
    select 1
    from public.orders
    where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
  )
);

drop policy if exists "Users can insert own order items" on public.order_items;
create policy "Users can insert own order items"
on public.order_items for insert
with check (
  exists (
    select 1
    from public.orders
    where orders.id = order_items.order_id
      and orders.user_id = auth.uid()
  )
);

insert into public.categories (name, slug)
values
  ('Ficcao', 'ficcao'),
  ('Nao-ficcao', 'nao-ficcao'),
  ('Romance', 'romance'),
  ('Suspense', 'suspense'),
  ('Fantasia', 'fantasia'),
  ('Biografia', 'biografia'),
  ('Negocios', 'negocios')
on conflict (slug) do nothing;

insert into public.books (category_id, title, author, description, isbn, price, stock, publisher, pages)
select c.id, v.title, v.author, v.description, v.isbn, v.price, v.stock, v.publisher, v.pages
from (
  values
    ('fantasia', 'O Senhor dos Aneis', 'J.R.R. Tolkien', 'Uma jornada epica pela Terra Media em busca da destruicao do Um Anel.', '978-8533613379', 89.90, 20, 'Martins Fontes', 1200),
    ('ficcao', '1984', 'George Orwell', 'Uma distopia sobre totalitarismo e vigilancia em massa.', '978-8535914849', 45.90, 30, 'Companhia das Letras', 416),
    ('romance', 'Orgulho e Preconceito', 'Jane Austen', 'Um classico romance sobre Elizabeth Bennet e Mr. Darcy.', '978-8544001097', 39.90, 18, 'Penguin', 424),
    ('suspense', 'O Codigo Da Vinci', 'Dan Brown', 'Um thriller de misterio envolvendo arte, historia e segredos.', '978-8580575491', 54.90, 25, 'Arqueiro', 432),
    ('nao-ficcao', 'Sapiens', 'Yuval Noah Harari', 'Uma breve historia da humanidade desde a Idade da Pedra.', '978-8525432629', 64.90, 22, 'L&PM', 464),
    ('biografia', 'Steve Jobs', 'Walter Isaacson', 'A biografia autorizada do fundador da Apple.', '978-8535918502', 59.90, 16, 'Companhia das Letras', 624),
    ('fantasia', 'Harry Potter e a Pedra Filosofal', 'J.K. Rowling', 'O inicio da jornada magica de Harry Potter em Hogwarts.', '978-8532530787', 49.90, 40, 'Rocco', 264),
    ('suspense', 'A Garota no Trem', 'Paula Hawkins', 'Um thriller psicologico sobre memoria e obsessao.', '978-8501103574', 42.90, 15, 'Record', 368),
    ('negocios', 'Como Fazer Amigos e Influenciar Pessoas', 'Dale Carnegie', 'O classico sobre relacoes humanas e comunicacao eficaz.', '978-8504018468', 37.90, 35, 'Nacional', 256),
    ('fantasia', 'O Hobbit', 'J.R.R. Tolkien', 'A aventura de Bilbo Bolseiro antes de O Senhor dos Aneis.', '978-8533613362', 44.90, 28, 'Martins Fontes', 336)
) as v(slug, title, author, description, isbn, price, stock, publisher, pages)
join public.categories c on c.slug = v.slug
on conflict (isbn) do nothing;
