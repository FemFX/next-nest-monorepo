export type UpdateProjectAgreementDto = {
	/**
	 * @description Номер дополнительного соглашения
	 * @type string | undefined
	 */
	number?: string;
	/**
	 * @description Название дополнительного соглашения
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Текст документа
	 * @type string | undefined
	 */
	documentText?: string;
	/**
	 * @description Изменение срока в днях
	 * @type number | undefined
	 */
	durationChange?: number;
	/**
	 * @description Изменение суммы
	 * @type number | undefined
	 */
	amountChange?: number;
	signedDate?: (Date | Date | number | Date) | null;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isSigned?: boolean;
};
