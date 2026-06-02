import { log } from '@rniverse/utils';
import { kafka } from './kafka.connection';
import { postgres } from './postgres.connection';
import { redis } from './redis.connection';

const __connections = { redis, postgres, kafka };

export const health = async () => {
	const checks = [
		{ name: 'redis', required: true },
		{ name: 'postgres', required: true },
		{ name: 'kafka', required: true },
	] as const;
	const healths = await Promise.all(
		checks.map((check) => __connections[check.name].health()),
	);

	const ok = healths.every((health) => health.ok);
	let isInWorkingState = true;
	const services = checks.reduce(
		(acc, service, index) => {
			if (!healths[index].ok) {
				log.error(
					healths[index].error,
					`HEALTH CHECK: ${service.name} connection failed:`,
				);
				if (service.required) {
					isInWorkingState = false;
				}
			}
			acc[service.name] = healths[index];
			return acc;
		},
		{} as Record<(typeof checks)[number]['name'], { ok: boolean; error?: any }>,
	);
	const result = {
		ok,
		services,
		isInWorkingState,
	};

	if (result.ok) {
		log.info('All connections are healthy');
	} else {
		if (result.isInWorkingState) {
			log.warn(
				result.services,
				'Some connections are unhealthy, but working state is OK:',
			);
		} else {
			log.error(
				result.services,
				'Not in working state, some critical connections are unhealthy',
			);
			process.exit(1);
		}
	}

	return result;
};

export const init = async () => {
	await Promise.all([
		postgres.connect(),
		redis.connect(),
		kafka.connect(),
	]).catch((err) => {
		log.error(err, 'Error initializing connections');
		process.exit(1);
	});
	await health();
};

export { kafka, postgres, redis };

export const connections = {
  integrations: {
    kafka,
    postgres,
    redis,
  },
  init,
  health,
};
