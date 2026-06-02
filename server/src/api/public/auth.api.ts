import Elysia from 'elysia';

export const authAPI = new Elysia({ prefix: '/auth' })
	.post(`/signup`, async ({ body }) => {
		return { ok: true };
	})
	.post(`/signin`, async ({ body }) => {
		return { ok: true };
	})
	.group(`/password`, (group) => {
		return group
			.post(`/forgot`, async ({ body }) => {
				return { ok: true };
			})
			.post(`/reset`, async ({ body }) => {
				return { ok: true };
			});
	});
