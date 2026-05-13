/* eslint-disable react-hooks/rules-of-hooks */
import type React from 'react';

import path from 'node:path';
import transformers from '@kubb/core/transformers';
import { useOperation, useOperationManager } from '@kubb/plugin-oas/hooks';
import {
	File as KubbFile,
	Function as KubbFunction,
	useApp,
} from '@kubb/react';
import { Mutation } from '@kubb/swagger-tanstack-query/components';

export const templates = {
	...Mutation.templates,
	react: (props: React.ComponentProps<typeof Mutation.templates.react>) => {
		const { name, params, JSDoc, client, hook, dataReturnType, mutateParams } =
			props;
		const { pluginManager } = useApp();
		const operation = useOperation();
		const { getFile } = useOperationManager();

		const file = getFile(operation);
		const clientOptions = [
			`method: "${client.method}"`,
			`url: ${client.path.template}`,
			client.withQueryParams ? 'params' : undefined,
			client.withData ? 'data' : undefined,
			client.withHeaders
				? 'headers: { ...headers, ...clientOptions.headers }'
				: undefined,
			'...clientOptions',
		].filter(Boolean);

		const resolvedClientOptions = `${transformers.createIndent(4)}${clientOptions.join(`,\n${transformers.createIndent(4)}`)}`;

		const root = path.resolve(
			pluginManager.config.root,
			pluginManager.config.output.path,
		);

		return (
			<>
				{/* @ts-ignore */}
				<KubbFile.Import
					name={['useInvalidationForMutation']}
					path={path.join(
						root,
						'../tanstack-query/use-invalidation-for-mutation.ts',
					)}
					root={file.path}
				/>
				{/* @ts-ignore */}
				<KubbFunction export name={name} params={params} JSDoc={JSDoc}>
					{`
       const { mutation: mutationOptions, client: clientOptions = {} } = options ?? {}

       const invalidationOnSuccess = useInvalidationForMutation("${name}")

       return ${hook.name}({
         mutationFn: async(${mutateParams}) => {
          ${hook.children || ''}
           const res = await client<${client.generics}>({
            ${resolvedClientOptions}
           })

           return ${dataReturnType === 'data' ? 'res.data' : 'res'}
         },
         ...mutationOptions,
         onSuccess: async (...args) => {
           const [argData, ...argsRest] = args;
           if (invalidationOnSuccess) await invalidationOnSuccess(argData, ...argsRest);
           if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args)
         }
       })`}
				</KubbFunction>
			</>
		);
	},
} as const;
