create table if not exists lab_users (
  id serial primary key,
  username varchar(80) not null unique,
  display_name varchar(120) not null,
  role varchar(40) not null
);

create table if not exists comments (
  id serial primary key,
  content text not null,
  created_at timestamp not null default current_timestamp
);
