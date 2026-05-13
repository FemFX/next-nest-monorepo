export type DeleteLabelOnTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	labelId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type DeleteLabelOnTask200 = unknown;
export type DeleteLabelOnTaskMutationResponse = unknown;
export type DeleteLabelOnTaskMutation = {
	Response: DeleteLabelOnTaskMutationResponse;
	PathParams: DeleteLabelOnTaskPathParams;
};
