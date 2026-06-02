import { RedpandaConnector } from '@rniverse/connectors';

export const kafka = new RedpandaConnector({
	url: process.env.KAFKA_URL || 'localhost:9092',
});
