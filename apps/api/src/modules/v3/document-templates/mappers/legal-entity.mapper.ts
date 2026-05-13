import { Case, NameJs } from '@manage-easy/name-js';
import { CompanyLegalEntity, Gender } from '@prisma/client';
import { detectGender } from '../../../v2/(contacts)/contacts/utils/detect-gender';
import { getContactFullName } from '../../../v2/(contacts)/contacts/utils/get-contact-full-name';
import { getContactInitials } from '../../../v2/(contacts)/contacts/utils/get-contact-initials';
import { LegalEntityFields } from '../interfaces/fields.interface';
import { prepareString } from '../utils/strings';

const mockFields: LegalEntityFields = {
	Название: null,
	ПолноеНазвание: null,
	КороткоеНазвание: null,
	Телефон: null,
	АдресСайта: null,
	ЭлектроннаяПочта: null,
	ИНН: null,
	КПП: null,
	ОКПО: null,
	ОГРН: null,
	Подписант: {
		Имя: null,
		Фамилия: null,
		Отчество: null,
		Инициалы: null,
		ФИО: null,
		ВЛице: null,
	},
	Адрес: {
		Юридический: null,
		Фактический: null,
		Почтовый: null,
	},
	Счет: {
		Номер: null,
		КоррСчет: null,
		НазваниеБанка: null,
		БИК: null,
	},
};

export function legalEntityFieldsMapper(
	data: CompanyLegalEntity | null,
): LegalEntityFields {
	if (!data) {
		return mockFields;
	}

	const directorFIO = {
		name: data.directorName ?? '',
		surname: data.directorSurname ?? '',
		patronymic: data.directorPatronymic ?? '',
	};

	return {
		Название: prepareString(data.title),
		ПолноеНазвание: prepareString(data.fullName),
		КороткоеНазвание: prepareString(data.shortName),
		Телефон: prepareString(data.phone),
		АдресСайта: prepareString(data.website),
		ЭлектроннаяПочта: prepareString(data.email),
		ИНН: prepareString(data.inn),
		КПП: prepareString(data.kpp),
		ОКПО: null, // TODO prepareString(data.okpo),
		ОГРН: null, // TODO prepareString(data.ogrn),
		Подписант: {
			Имя: prepareString(data.directorName),
			Фамилия: prepareString(data.directorSurname),
			Отчество: prepareString(data.directorPatronymic),
			Инициалы: prepareString(getContactInitials(directorFIO)),
			ФИО: prepareString(getContactFullName(directorFIO)),
			ВЛице: prepareString(
				new NameJs({
					firstName: data.directorName || undefined,
					lastName: data.directorSurname || undefined,
					middleName: data.directorPatronymic || undefined,
					gender:
						detectGender({
							name: data.directorName,
							surname: data.directorSurname,
							patronymic: data.directorPatronymic,
						}) ?? Gender.Ambiguous,
				}).fullName(Case.Genitive),
			),
		},
		Адрес: {
			Юридический: prepareString(data.legalAddress),
			Фактический: prepareString(data.actualAddress),
			Почтовый: prepareString(data.postalAddress),
		},
		Счет: {
			Номер: null, // TODO
			КоррСчет: null, // TODO
			НазваниеБанка: null, // TODO
			БИК: null, // TODO
		},
	};
}
