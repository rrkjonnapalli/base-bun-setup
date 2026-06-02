import { log } from '@rniverse/utils';
import Elysia from 'elysia';

export const logger = () =>
	new Elysia({ name: 'logger' })
		.derive({ as: 'global' }, ({ request }) => {
			const { method, url } = request;
			const endpoint = `${method} ${url}`;
			const receivedAt = Date.now();
			log.info(`Processing: ${endpoint}`);
			return { receivedAt, endpoint };
		})
		.onAfterResponse({ as: 'global' }, ({ receivedAt, endpoint, set }) => {
			const duration = Date.now() - receivedAt;
			log.info(`Processed:  ${set.status} - ${endpoint} - ${duration}ms`);
		});
