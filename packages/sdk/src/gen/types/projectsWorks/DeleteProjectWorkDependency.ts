import type { DeleteProjectWorkDependencyBody } from '../DeleteProjectWorkDependencyBody';

export type DeleteProjectWorkDependencyPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectWorkDependency200 = unknown;
export type DeleteProjectWorkDependencyMutationRequest =
	DeleteProjectWorkDependencyBody;
export type DeleteProjectWorkDependencyMutationResponse = unknown;
export type DeleteProjectWorkDependencyMutation = {
	Response: DeleteProjectWorkDependencyMutationResponse;
	Request: DeleteProjectWorkDependencyMutationRequest;
	PathParams: DeleteProjectWorkDependencyPathParams;
};
