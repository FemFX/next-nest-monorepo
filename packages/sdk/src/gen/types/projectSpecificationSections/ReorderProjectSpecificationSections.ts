import type { ReorderProjectSpecificationSectionsBody } from '../ReorderProjectSpecificationSectionsBody';

export type ReorderProjectSpecificationSectionsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type ReorderProjectSpecificationSections200 = unknown;
export type ReorderProjectSpecificationSectionsMutationRequest =
	ReorderProjectSpecificationSectionsBody;
export type ReorderProjectSpecificationSectionsMutationResponse = unknown;
export type ReorderProjectSpecificationSectionsMutation = {
	Response: ReorderProjectSpecificationSectionsMutationResponse;
	Request: ReorderProjectSpecificationSectionsMutationRequest;
	PathParams: ReorderProjectSpecificationSectionsPathParams;
};
