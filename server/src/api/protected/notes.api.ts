import Elysia from 'elysia';

export const notesAPI = new Elysia({ prefix: '/notes' })
	.post(`/`, async ({ body }) => {
		return { ok: true };
	})
	.get(`/`, async ({ body }) => {
		return { ok: true };
	})
	.group(`/:id`, (noteAPI) => {
		return noteAPI
			.get(`/`, async ({ body }) => {
				return { ok: true };
			})
			.patch(`/`, async ({ body }) => {
				return { ok: true };
			})
			.delete(`/`, async ({ body }) => {
				return { ok: true };
			});
	});
