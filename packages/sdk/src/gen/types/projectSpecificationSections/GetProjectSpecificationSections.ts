import type { GetProjectSpecificationSectionsResponse } from '../GetProjectSpecificationSectionsResponse';

export type GetProjectSpecificationSectionsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectSpecificationSections200 =
	GetProjectSpecificationSectionsResponse;
export type GetProjectSpecificationSectionsQueryResponse =
	GetProjectSpecificationSectionsResponse;
export type GetProjectSpecificationSectionsQuery = {
	Response: GetProjectSpecificationSectionsQueryResponse;
	PathParams: GetProjectSpecificationSectionsPathParams;
};
