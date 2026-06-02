import Elysia from 'elysia';

export const publicEventAPI = new Elysia({ prefix: '/public-event' })
	.post(`/process`, async ({ body }) => {
		return { ok: true };
	})
	.get(`/track`, async ({ body }) => {
		return { ok: true };
	});
