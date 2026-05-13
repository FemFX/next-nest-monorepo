import { numberToWord } from '@manage-easy/number-to-word';
import { ProjectAgreement } from '@prisma/client';
import { AdditionalAgreementFields } from '../interfaces/fields.interface';
import { prepareDate } from '../utils/dates';
import { prepareString } from '../utils/strings';

const mockFields: AdditionalAgreementFields = {
	Номер: null,
	Название: null,
	Дата: null,
	Текст: null,
	Сумма: null,
	СуммаПрописью: null,
	ИзмененияСрокаДни: null,
	ИзмененияСрокаДниПрописью: null,
};

export function additionalAgreementFieldsMapper(
	data: ProjectAgreement | null,
): AdditionalAgreementFields {
	if (!data) {
		return mockFields;
	}

	return {
		Номер: prepareString(data.number),
		Название: prepareString(data.title),
		Дата: prepareDate(data.signedDate),
		Текст: prepareString(data.documentText),
		Сумма: data.amountChange.toNumber(),
		СуммаПрописью: numberToWord(data.amountChange.toNumber()),
		ИзмененияСрокаДни: data.durationChange,
		ИзмененияСрокаДниПрописью: numberToWord(data.durationChange),
	};
}
