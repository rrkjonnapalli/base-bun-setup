import { SQLConnector } from '@rniverse/connectors';

export const postgres = new SQLConnector({
	url: process.env.POSTGRES_URL || 'postgres://localhost:5432/integrator',
});
