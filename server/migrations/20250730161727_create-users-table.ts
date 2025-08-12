// src/migrations/YYYYMMDDHHMMSS_create-users-table.ts
import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary(); // Auto-incrementing primary key
    table.string('username').unique().nullable(); // Add username column, can be null initially, must be unique
    // Email column, unique and required
    table.string('password').notNullable(); // Password column, required (Feathers handles hashing)
    table.string('role').notNullable().defaultTo('user'); // Role column with a default value
    table.timestamps(true, true); // Adds `createdAt` and `updatedAt` columns automatically
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('users');
}