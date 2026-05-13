import type { AuditableEntity } from '../AuditableEntity';
import type { GetAuditTrailsResponse } from '../GetAuditTrailsResponse';

export type GetAuditTrailsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: AuditableEntity;
};
export type GetAuditTrails200 = GetAuditTrailsResponse;
export type GetAuditTrailsQueryResponse = GetAuditTrailsResponse;
export type GetAuditTrailsQuery = {
	Response: GetAuditTrailsQueryResponse;
	QueryParams: GetAuditTrailsQueryParams;
};
