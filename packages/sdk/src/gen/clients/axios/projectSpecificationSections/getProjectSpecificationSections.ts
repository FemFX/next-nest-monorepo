import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectSpecificationSectionsPathParams,
	GetProjectSpecificationSectionsQueryResponse,
} from '../../../types/projectSpecificationSections/GetProjectSpecificationSections';

/**
 * @summary Список
 * @link /api/projects/:projectId/specification-sections
 */
export async function getProjectSpecificationSections(
	projectId: GetProjectSpecificationSectionsPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectSpecificationSectionsQueryResponse>> {
	const res = await client<GetProjectSpecificationSectionsQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/specification-sections`,
		...options,
	});
	return res;
}
