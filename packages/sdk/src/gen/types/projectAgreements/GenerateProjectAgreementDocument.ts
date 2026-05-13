import type { FileEntity } from '../FileEntity';

export type GenerateProjectAgreementDocumentPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GenerateProjectAgreementDocument200 = FileEntity;
export type GenerateProjectAgreementDocumentMutationResponse = FileEntity;
export type GenerateProjectAgreementDocumentMutation = {
	Response: GenerateProjectAgreementDocumentMutationResponse;
	PathParams: GenerateProjectAgreementDocumentPathParams;
};
