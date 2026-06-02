import Elysia from 'elysia';

export const commentsAPI = new Elysia({ prefix: '/comments' })
	.post(`/`, async ({ body }) => {
		return { ok: true };
	})
	.get(`/`, async ({ body }) => {
		return { ok: true };
	})
	.group(`/:id`, (commentAPI) => {
		return commentAPI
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
