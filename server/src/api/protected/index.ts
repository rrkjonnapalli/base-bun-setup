import Elysia from 'elysia';
import { guard } from '../../middlewares/guard.middleware';
import { commentsAPI } from './comments.api';
import { eventAPI } from './event.api';
import { notesAPI } from './notes.api';

export const protectedAPI = new Elysia({})
	.use(guard())
	.use(eventAPI)
	.use(notesAPI)
	.use(commentsAPI);
