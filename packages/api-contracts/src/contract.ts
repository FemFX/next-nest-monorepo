import { initContract } from '@ts-rest/core';
import { peersRouter } from './contracts';

const c = initContract();

export const contract = c.router(
	{
		peers: peersRouter,
	},
	{
		// pathPrefix: '/api', TODO: add when all implemented
		strictStatusCodes: true,
	},
);
