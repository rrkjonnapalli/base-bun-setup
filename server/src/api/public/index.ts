import Elysia from 'elysia';
import { authAPI } from './auth.api';
import { publicEventAPI } from './event.api';
import { healthAPI } from './health.api';

export const publicAPI = new Elysia({})
	.use(authAPI)
	.use(publicEventAPI)
	.use(healthAPI);
