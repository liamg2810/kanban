import { getRequestEvent } from '$app/server';
import * as auth from '$lib/server/auth';
import { db } from '$lib/server/db';
import { board } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const user = requireLogin();

	const boards = await db.select().from(board).where(eq(board.userId, user.id));

	return { user, boards };
};

export const actions: Actions = {
	logout: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}
		await auth.invalidateSession(event.locals.session.id);
		auth.deleteSessionTokenCookie(event);

		return redirect(302, '/login');
	},
	CreateBoard: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}

		const user = requireLogin();

		const data = await event.request.formData();

		const boardName = data.get('boardName');

		if (!boardName) {
			return fail(400, { boardName, missing: true });
		}

		const b = await db
			.insert(board)
			.values({ name: boardName.toString(), userId: user.id })
			.returning();

		if (b.length === 0) {
			return fail(500);
		}

		return redirect(302, `/boards/${b[0].id}`);
	}
};

function requireLogin() {
	const { locals } = getRequestEvent();

	if (!locals.user) {
		return redirect(302, '/login');
	}

	return locals.user;
}
