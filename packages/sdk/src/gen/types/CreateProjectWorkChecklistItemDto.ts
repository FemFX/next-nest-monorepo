export type CreateProjectWorkChecklistItemDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Выполнено?
	 * @type boolean | undefined
	 */
	isChecked?: boolean;
};
