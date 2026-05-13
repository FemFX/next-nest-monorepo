import { Case, NameJs } from '@manage-easy/name-js';
import { Counterparty, CounterpartyType, Gender } from '@prisma/client';
import { detectGender } from '../../../v2/(contacts)/contacts/utils/detect-gender';
import { getContactFullName } from '../../../v2/(contacts)/contacts/utils/get-contact-full-name';
import { getContactInitials } from '../../../v2/(contacts)/contacts/utils/get-contact-initials';
import {
	CounterpartyFields,
	FieldsCounterpartyType,
} from '../interfaces/fields.interface';
import { prepareDate } from '../utils/dates';
import { prepareString } from '../utils/strings';

const counterpartyTypeMapper: Record<CounterpartyType, FieldsCounterpartyType> =
	{
		Individual: 'ФЛ',
		IndividualEntrepreneur: 'ИП',
		LegalEntity: 'ЮЛ',
	};

const mockFields: CounterpartyFields = {
	Тип: false,
	Категория: {
		Клиент: false,
		Поставщик: false,
		Субподрядчик: false,
		Сотрудник: false,
	},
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
	ОГРНИП: null,
	Адрес: {
		Юридический: null,
		Фактический: null,
		Почтовый: null,
	},
	Имя: null,
	Фамилия: null,
	Отчество: null,
	ФИО: null,
	Инициалы: null,
	ВЛице: null,
	Паспорт: {
		Серия: null,
		Номер: null,
		ДатаВыдачи: null,
		КемВыдан: null,
		КодПодразделения: null,
	},
	Счет: {
		Номер: null,
		КоррСчет: null,
		НазваниеБанка: null,
		БИК: null,
	},
};

export function counterpartyFieldsMapper(
	data: Counterparty | null,
): CounterpartyFields {
	if (!data) {
		return mockFields;
	}

	const fio = {
		name: data.name ?? '',
		surname: data.surname ?? '',
		patronymic: data.patronymic ?? '',
	};

	return {
		Тип: counterpartyTypeMapper[data.type],
		Категория: {
			Клиент: data.categories.includes('Client'),
			Поставщик: data.categories.includes('Supplier'),
			Субподрядчик: data.categories.includes('Subcontractor'),
			Сотрудник: data.categories.includes('Employee'),
		},
		Название: prepareString(data.title),
		ПолноеНазвание: prepareString(data.fullName),
		КороткоеНазвание: prepareString(data.shortName),
		Телефон: prepareString(data.phone),
		АдресСайта: prepareString(data.website),
		ЭлектроннаяПочта: prepareString(data.email),
		ИНН: prepareString(data.inn),
		КПП: prepareString(data.kpp),
		ОКПО: prepareString(data.okpo),
		ОГРН: prepareString(data.ogrn),
		ОГРНИП: prepareString(data.ogrn),
		Адрес: {
			Юридический: prepareString(data.legalAddress),
			Фактический: prepareString(data.actualAddress),
			Почтовый: prepareString(data.postalAddress),
		},
		Имя: prepareString(data.name),
		Фамилия: prepareString(data.surname),
		Отчество: prepareString(data.patronymic),
		ФИО: prepareString(getContactFullName(fio)),
		Инициалы: prepareString(getContactInitials(fio)),
		ВЛице: prepareString(
			new NameJs({
				firstName: data.name || undefined,
				lastName: data.surname || undefined,
				middleName: data.patronymic || undefined,
				gender:
					detectGender({
						name: data.name,
						surname: data.surname,
						patronymic: data.patronymic,
					}) ?? Gender.Ambiguous,
			}).fullName(Case.Genitive),
		),
		Паспорт: {
			Серия: prepareString(data.passportSeries),
			Номер: prepareString(data.passportNumber),
			ДатаВыдачи: prepareDate(data.passportIssueDate),
			КемВыдан: prepareString(data.passportIssuedBy),
			КодПодразделения: prepareString(data.passportDepartmentCode),
		},
		Счет: {
			Номер: null, // TODO
			КоррСчет: null, // TODO
			НазваниеБанка: null, // TODO
			БИК: null, // TODO
		},
	};
}
