import type { ProjectAgreementOnSpecificationLineAction } from './ProjectAgreementOnSpecificationLineAction';

export type GetProjectSpecificationLinesResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Порядок сортировки
	 * @type number
	 */
	order: number;
	/**
	 * @description Связь с проектом
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Значение строки
	 * @type string
	 */
	value: string;
	/**
	 * @description Значение строки
	 * @type string
	 */
	originalValue: string;
	/**
	 * @type string
	 */
	action: ProjectAgreementOnSpecificationLineAction;
	/**
	 * @type array | undefined
	 */
	prevValues?: {
		/**
		 * @type string
		 */
		value: string;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		agreementId: number;
		/**
		 * @type string
		 */
		title: string;
	}[];
	/**
	 * @type object | undefined
	 */
	destination?: {
		/**
		 * @type string
		 */
		number: string;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @type string
		 */
		title: string;
	};
}[];
