import { health } from '@connections';
import Elysia from 'elysia';

export const healthAPI = new Elysia({}).get('/health', async () => {
	return await health();
});
