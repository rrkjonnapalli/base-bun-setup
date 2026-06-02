import { RedisConnector } from '@rniverse/connectors';

export const redis = new RedisConnector({
	url: process.env.REDIS_URL || 'redis://localhost:6379',
	idleTimeout: 0,
});
