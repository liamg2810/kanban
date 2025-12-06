import { getRequestEvent } from '$app/server';
import { db } from '$lib/server/db';
import { board, type Board } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const user = requireLogin();

	let b: Board;

	try {
		[b] = await db.select().from(board).where(eq(board.id, params.boardId));
	} catch {
		return redirect(302, '/');
	}

	if (!b) {
		return redirect(302, '/');
	}

	return { data: b.name };
};

function requireLogin() {
	const { locals } = getRequestEvent();

	if (!locals.user) {
		return redirect(302, '/login');
	}

	return locals.user;
}
