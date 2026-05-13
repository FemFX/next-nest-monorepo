/* eslint-disable react-hooks/rules-of-hooks */
import type React from 'react';

import path from 'node:path';
import { useOperationManager, useOperations } from '@kubb/plugin-oas/hooks';
import {
	File as KubbFile,
	Type as KubbType,
	Parser,
	useApp,
} from '@kubb/react';
import type { PluginTanstackQuery } from '@kubb/swagger-tanstack-query';
import { Operations } from '@kubb/swagger-tanstack-query/components';

export const templates = {
	...Operations.templates,
	root: (props: React.ComponentProps<typeof Operations.templates.root>) => {
		const {
			plugin: { key: pluginKey },
			pluginManager,
		} = useApp<PluginTanstackQuery>();
		const operations = useOperations();
		const { getName, getSchemas } = useOperationManager();

		const root = path.resolve(
			pluginManager.config.root,
			pluginManager.config.output.path,
		);

		const imports = operations
			.flatMap((operation) => {
				const schemas = getSchemas(operation);

				return [
					schemas.pathParams?.name
						? capitalizeFirstLetter(schemas.pathParams?.name)
						: null,
					schemas.response?.name
						? capitalizeFirstLetter(schemas.response?.name)
						: null,
					schemas.request?.name
						? capitalizeFirstLetter(schemas.request.name)
						: null,
				];
			})
			.filter(Boolean) as string[];

		const invalidations = operations.reduce(
			(acc, operation) => {
				const name = getName(operation, { pluginKey, type: 'function' });
				const schemas = getSchemas(operation);

				const responseType = schemas.response?.name
					? capitalizeFirstLetter(schemas.response.name)
					: 'unknown';
				const requestType = schemas.request?.name
					? capitalizeFirstLetter(schemas.request.name)
					: null;
				const pathParamsType = schemas.pathParams?.name
					? capitalizeFirstLetter(schemas.pathParams.name)
					: null;
				if (requestType && pathParamsType) {
					acc[name] =
						`UseMutationOptions<${responseType}, unknown, ${pathParamsType} & { data?: ${requestType} | undefined }>['onSuccess']`;
				} else if (requestType) {
					acc[name] =
						`UseMutationOptions<${responseType}, unknown, { data: ${requestType} }>['onSuccess']`;
				} else if (pathParamsType) {
					acc[name] =
						`UseMutationOptions<${responseType}, unknown, ${pathParamsType}>['onSuccess']`;
				} else {
					acc[name] =
						`UseMutationOptions<${responseType}, unknown, void>['onSuccess']`;
				}

				return acc;
			},
			{} as Record<string, string>,
		);

		return (
			<>
				{/* @ts-ignore */}
				<Parser language="typescript">
					{/* @ts-ignore */}
					<KubbFile
						baseName="invalidations.ts"
						path={path.join(root, './invalidations.ts')}
					>
						{/* @ts-ignore */}
						<KubbFile.Import
							name={imports}
							path={path.join(root, './index.ts')}
							root={path.join(root, './invalidations.ts')}
							isTypeOnly
						/>

						{/* @ts-ignore */}
						<KubbFile.Import
							isTypeOnly
							name={['UseMutationOptions']}
							path="@tanstack/react-query"
						/>
						{/* @ts-ignore */}
						<KubbFile.Source>
							{/* @ts-ignore */}
							<KubbType export name="Invalidations">
								{`{
                ${Object.entries(invalidations)
									.map(([key, value]) => `${JSON.stringify(key)}: ${value};`)
									.join('\n')}
              }`}
							</KubbType>
						</KubbFile.Source>
					</KubbFile>
				</Parser>
			</>
		);
	},
} as const;

function capitalizeFirstLetter(string: string) {
	return string.charAt(0).toUpperCase() + string.slice(1);
}
