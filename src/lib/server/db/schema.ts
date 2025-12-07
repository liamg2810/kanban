import { integer, pgTable, serial, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm/relations';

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
	id: uuid('id').defaultRandom().notNull().primaryKey(),
	name: text('name').notNull(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id)
});

export const epic = pgTable('epic', {
	id: uuid('id').defaultRandom().notNull().primaryKey(),
	name: text().notNull(),
	boardId: uuid('board_id')
		.notNull()
		.references(() => board.id),
	order: integer('order').notNull().default(0)
});

export const task = pgTable('task', {
	id: uuid('id').defaultRandom().notNull().primaryKey(),
	epicId: uuid('epic_id')
		.notNull()
		.references(() => epic.id),
	name: text('name').notNull(),
	description: text('description')
});

export type Session = typeof session.$inferSelect;
export type User = typeof user.$inferSelect;
export type Board = typeof board.$inferSelect;
export type Epic = typeof epic.$inferSelect;
export type Task = typeof task.$inferSelect;

export const epicRelations = relations(epic, ({ many }) => ({
	tasks: many(task)
}));
export const taskRelations = relations(task, ({ one }) => ({
	epic: one(epic, {
		fields: [task.epicId],
		references: [epic.id]
	})
}));
