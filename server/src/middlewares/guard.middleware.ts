import { verify } from '@rniverse/utils';
import Elysia from 'elysia';

export const guard = () =>
	new Elysia({ name: 'guard' }).resolve(
		{ as: 'scoped' },
		async ({ request, status }) => {
			const token = request.headers
				.get('authorization')
				?.replace('Bearer ', '');
			if (!token) return status(401, 'Unauthorized');
			const payload = await verify(token).catch(() => null);
			if (!payload) return status(401, 'Unauthorized');
			return { payload };
		},
	);
