import type { HandleProjectSpecificationSectionsDto } from '../HandleProjectSpecificationSectionsDto';

export type HandleProjectSpecificationSectionsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type HandleProjectSpecificationSections200 = unknown;
export type HandleProjectSpecificationSectionsMutationRequest =
	HandleProjectSpecificationSectionsDto;
export type HandleProjectSpecificationSectionsMutationResponse = unknown;
export type HandleProjectSpecificationSectionsMutation = {
	Response: HandleProjectSpecificationSectionsMutationResponse;
	Request: HandleProjectSpecificationSectionsMutationRequest;
	PathParams: HandleProjectSpecificationSectionsPathParams;
};
