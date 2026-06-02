import { createAPI } from '@api';
import { openapi } from '@elysiajs/openapi';
import { cxt$req, log } from '@rniverse/utils';
import { Elysia } from 'elysia';
import { connections } from '@connections';

await connections.init();
const api = await createAPI();

cxt$req.withRequestId({ requestId: 'SERVER_LOG' })();

const app = new Elysia({ strictPath: true })
	.use(openapi())
	.use(api)
	.listen(process.env.PORT || 3000);

log.info(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
