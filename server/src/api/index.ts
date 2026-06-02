import { cors } from '@elysiajs/cors';
import { cxt$req } from '@rniverse/utils';
import Elysia from 'elysia';
import { logger } from '../middlewares/log.middleware';
import { protectedAPI } from './protected';
import { publicAPI } from './public';

export const createAPI = async () => {
	const api = new Elysia({ prefix: '/api' })
		.derive(cxt$req.withRequestId())
		.use(logger())
		.use(cors())
		.use(publicAPI)
		.use(protectedAPI)
		.get('', () => ({ ok: true, message: 'Hello Elysia' }));
	return api;
};
