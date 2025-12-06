import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	age: integer('age'),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const board = pgTable('board', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id)
});

export const epic = pgTable('epic', {
	id: text('id').primaryKey(),
	name: text().notNull(),
	boardId: text('board_id')
		.notNull()
		.references(() => board.id),
	order: integer('order').notNull().default(0)
});

export const task = pgTable('task', {
	id: text('id').primaryKey(),
	epicId: text('epic_id')
		.notNull()
		.references(() => epic.id),
	name: text('name').notNull(),
	description: text('description')
});

export type Session = typeof session.$inferSelect;

export type User = typeof user.$inferSelect;
