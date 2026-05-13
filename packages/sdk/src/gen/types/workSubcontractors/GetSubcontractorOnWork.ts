import type { SubcontractorOnWorkEntity } from '../SubcontractorOnWorkEntity';

export type GetSubcontractorOnWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	subcontractorId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type GetSubcontractorOnWork200 = SubcontractorOnWorkEntity;
export type GetSubcontractorOnWorkQueryResponse = SubcontractorOnWorkEntity;
export type GetSubcontractorOnWorkQuery = {
	Response: GetSubcontractorOnWorkQueryResponse;
	PathParams: GetSubcontractorOnWorkPathParams;
};
