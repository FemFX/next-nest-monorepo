import type { ProjectAgreementOnSpecificationLineAction } from './ProjectAgreementOnSpecificationLineAction';

export type CreateProjectAgreementOnSpecificationLineDto = {
	/**
	 * @description Новое значение
	 * @type string
	 */
	value: string;
	/**
	 * @type string
	 */
	action: ProjectAgreementOnSpecificationLineAction;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	lineId: number;
};
