import type { CreateProjectContactDto } from '../CreateProjectContactDto';
import type { ProjectContactEntity } from '../ProjectContactEntity';

export type CreateProjectContactsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectContacts200 = ProjectContactEntity;
export type CreateProjectContactsMutationRequest = CreateProjectContactDto;
export type CreateProjectContactsMutationResponse = ProjectContactEntity;
export type CreateProjectContactsMutation = {
	Response: CreateProjectContactsMutationResponse;
	Request: CreateProjectContactsMutationRequest;
	PathParams: CreateProjectContactsPathParams;
};
