import Elysia from 'elysia';

export const eventAPI = new Elysia({ prefix: '/event' })
	.post(`/process`, async ({ body }) => {
		return { ok: true };
	})
	.get(`/track`, async ({ body }) => {
		return { ok: true };
	});
