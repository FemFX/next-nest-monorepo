import * as dotenv from 'dotenv';
dotenv.config();

import { defineConfig } from '@kubb/core';
import { pluginOas } from '@kubb/plugin-oas';
import { pluginClient } from '@kubb/swagger-client';
import { pluginTanstackQuery } from '@kubb/swagger-tanstack-query';
import { pluginTs } from '@kubb/swagger-ts';
import { pluginZod } from '@kubb/swagger-zod';

import * as mutation from './src/templates/mutate';
import * as operations from './src/templates/operations';

export default defineConfig({
	root: '.',
	hooks: {
		done: ['pnpm run fix'],
	},
	input: {
		path: `${process.env.API_URL}/api/swagger-yaml`,
	},
	output: {
		path: './src/gen',
		clean: true,
	},
	plugins: [
		pluginOas({
			validate: true,
			output: false,
		}),
		pluginTs({
			output: {
				path: './types',
			},
			group: {
				type: 'tag',
				output: './types/{{tag}}',
			},
			exclude: [
				{ type: 'tag', pattern: 'peers' },
				{ type: 'operationId', pattern: '.*(Peer|peers|Peers).*' },
				{ type: 'path', pattern: '/peers.*' },
				{ type: 'operationId', pattern: '.*peer.*' },
				{
					type: 'operationId',
					pattern: 'sendMessage',
				},
			],
			enumType: 'enum',
			dateType: 'date',
			unknownType: 'unknown',
			// optionalType: 'questionTokenAndUndefined',
			// oasType: false,
		}),
		pluginZod({
			output: {
				path: './zod',
			},
			group: {
				type: 'tag',
				output: './zod/{{tag}}',
			},
			typed: true,
			dateType: 'date',
			unknownType: 'unknown',
			coercion: true,
			typedSchema: false,
			exclude: [
				{ type: 'tag', pattern: 'peers' },
				{ type: 'operationId', pattern: '.*(Peer|peers|Peers).*' },
				{ type: 'path', pattern: '/peers.*' },
				{ type: 'operationId', pattern: '.*peer.*' },
				{
					type: 'operationId',
					pattern: 'sendMessage',
				},
			],
		}),
		pluginTanstackQuery({
			output: {
				path: './hooks',
			},
			group: {
				type: 'tag',
				output: './hooks/{{tag}}',
			},
			framework: 'react',
			suspense: false,
			mutate: {
				variablesType: 'mutate',
				methods: ['put', 'post', 'patch', 'delete'],
			},
			templates: {
				operations: operations.templates,
				mutation: mutation.templates,
			},
			client: {
				importPath: '../../../client',
			},
			dataReturnType: 'data',
			infinite: false,
			exclude: [
				{ type: 'tag', pattern: 'peers' },
				{ type: 'operationId', pattern: '.*(Peer|peers|Peers).*' },
				{ type: 'path', pattern: '/peers.*' },
				{
					type: 'operationId',
					pattern: 'uploadFile',
				},
				{ type: 'operationId', pattern: '.*peer.*' },
				{
					type: 'operationId',
					pattern: 'sendMessage',
				},
			],
		}),
		pluginClient({
			output: {
				path: './clients/axios',
			},
			group: {
				type: 'tag',
				output: './clients/axios/{{tag}}',
			},
			client: {
				importPath: '../../../../client',
			},
			pathParamsType: 'inline',
			dataReturnType: 'full',
			exclude: [
				{ type: 'tag', pattern: 'peers' },
				{ type: 'operationId', pattern: '.*(Peer|peers|Peers).*' },
				{ type: 'path', pattern: '/peers.*' },
				{
					type: 'operationId',
					pattern: 'uploadFile',
				},
				{ type: 'operationId', pattern: '.*peer.*' },
				{
					type: 'operationId',
					pattern: 'sendMessage',
				},
			],
		}),
	],
});
