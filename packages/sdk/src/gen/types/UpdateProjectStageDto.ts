export type UpdateProjectStageDto = {
	description?: string | null;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isCanceled?: boolean;
};
