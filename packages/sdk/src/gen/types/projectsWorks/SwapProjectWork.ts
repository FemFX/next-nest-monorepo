import type { SwapProjectWorkDto } from '../SwapProjectWorkDto';

export type SwapProjectWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type SwapProjectWork200 = unknown;
export type SwapProjectWorkMutationRequest = SwapProjectWorkDto;
export type SwapProjectWorkMutationResponse = unknown;
export type SwapProjectWorkMutation = {
	Response: SwapProjectWorkMutationResponse;
	Request: SwapProjectWorkMutationRequest;
	PathParams: SwapProjectWorkPathParams;
};
