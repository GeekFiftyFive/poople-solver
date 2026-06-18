import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.raw(
    `CREATE TABLE words (
      id serial primary key,
      word text not null
    )
  `,
  );

  await knex.raw(
    `CREATE TABLE edges (
      id serial primary key,
      source integer not null,
      target integer not null,
      constraint fk_source foreign key (source) references words (id),
      constraint fk_target foreign key (target) references words (id)
    )
  `,
  );
}

export async function down(knex: Knex): Promise<void> {
  await knex.raw("DROP TABLE edges");
  await knex.raw("DROP TABLE words");
}
