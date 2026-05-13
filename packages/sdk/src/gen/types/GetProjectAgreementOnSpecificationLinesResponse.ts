import type { ProjectAgreementOnSpecificationLineAction } from './ProjectAgreementOnSpecificationLineAction';

export type GetProjectAgreementOnSpecificationLinesResponse = {
	/**
	 * @type string
	 */
	action: ProjectAgreementOnSpecificationLineAction;
	/**
	 * @description Новое значение
	 * @type string
	 */
	value: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	lineId: number;
	createdAt: Date | Date | number | Date;
}[];
