import type { CreateProjectSpecificationSectionsDto } from '../CreateProjectSpecificationSectionsDto';

export type CreateProjectSpecificationSectionsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectSpecificationSections200 = unknown;
export type CreateProjectSpecificationSectionsMutationRequest =
	CreateProjectSpecificationSectionsDto;
export type CreateProjectSpecificationSectionsMutationResponse = unknown;
export type CreateProjectSpecificationSectionsMutation = {
	Response: CreateProjectSpecificationSectionsMutationResponse;
	Request: CreateProjectSpecificationSectionsMutationRequest;
	PathParams: CreateProjectSpecificationSectionsPathParams;
};
