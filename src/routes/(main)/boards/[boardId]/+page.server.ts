import { getRequestEvent } from '$app/server';
import { db } from '$lib/server/db';
import { board, epic, task, type Board } from '$lib/server/db/schema';
import { fail, redirect } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const user = requireLogin();

	let b: Board;

	try {
		b = await getBoard(params.boardId);
	} catch {
		return redirect(302, '/');
	}

	if (!b) {
		return redirect(302, '/');
	}

	const epics = await db.query.epic.findMany({
		where: eq(epic.boardId, b.id),
		with: {
			tasks: true
		}
	});

	return { data: b.name, epics };
};

export const actions: Actions = {
	createEpic: async (event) => {
		const user = requireLogin();

		const formData = await event.request.formData();

		const epicName = formData.get('epicName');

		if (!epicName) {
			return fail(400, { epicName, missing: true });
		}

		let b: Board;

		try {
			b = await getBoard(event.params.boardId);
		} catch {
			return redirect(302, '/');
		}

		if (!b) {
			return redirect(302, '/');
		}

		await db.insert(epic).values({ name: epicName.toString(), boardId: b.id });
	},
	createTask: async (event) => {
		const user = requireLogin();

		const formData = await event.request.formData();

		const epicId = formData.get('epicId');

		if (!epicId) {
			return fail(400, { epicId, missing: true });
		}

		const taskName = formData.get('taskName');

		if (!taskName) {
			return fail(400, { taskName, missing: true });
		}

		let b: Board;

		try {
			b = await getBoard(event.params.boardId);
		} catch {
			return redirect(302, '/');
		}

		if (!b) {
			return redirect(302, '/');
		}

		const [e] = await db.select().from(epic).where(eq(epic.id, epicId.toString()));

		if (e.boardId !== b.id) {
			return redirect(302, '/');
		}

		await db.insert(task).values({ name: taskName.toString(), epicId: e.id });
	}
};

function requireLogin() {
	const { locals } = getRequestEvent();

	if (!locals.user) {
		return redirect(302, '/login');
	}

	return locals.user;
}

async function getBoard(boardId: string) {
	const user = requireLogin();

	const [b] = await db
		.select()
		.from(board)
		.where(and(eq(board.id, boardId), eq(board.userId, user.id)));

	return b;
}
