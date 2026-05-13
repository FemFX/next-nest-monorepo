import type { ArchitecturalProjectStatus } from '../ArchitecturalProjectStatus';
import type { GetArchitecturalProjectsResponse } from '../GetArchitecturalProjectsResponse';

export type GetArchitecturalProjectsQueryParams = {
	/**
	 * @type string | undefined
	 */
	status?: ArchitecturalProjectStatus;
	/**
	 * @type array | undefined
	 */
	excludeIds?: string[];
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
export type GetArchitecturalProjects200 = GetArchitecturalProjectsResponse;
export type GetArchitecturalProjectsQueryResponse =
	GetArchitecturalProjectsResponse;
export type GetArchitecturalProjectsQuery = {
	Response: GetArchitecturalProjectsQueryResponse;
	QueryParams: GetArchitecturalProjectsQueryParams;
};
