export type FieldsCounterpartyType = 'ФЛ' | 'ИП' | 'ЮЛ';

export interface LegalEntityFields {
	Название: string | null;
	ПолноеНазвание: string | null;
	КороткоеНазвание: string | null;
	Телефон: string | null;
	АдресСайта: string | null;
	ЭлектроннаяПочта: string | null;
	ИНН: string | null;
	КПП: string | null;
	ОКПО: string | null;
	ОГРН: string | null;
	Подписант: {
		Имя: string | null;
		Фамилия: string | null;
		Отчество: string | null;
		Инициалы: string | null;
		ФИО: string | null;
		ВЛице: string | null;
	};
	Адрес: {
		Юридический: string | null;
		Фактический: string | null;
		Почтовый: string | null;
	};
	Счет: {
		Номер: string | null;
		КоррСчет: string | null;
		НазваниеБанка: string | null;
		БИК: string | null;
	};
}

export interface CounterpartyFields {
	Тип: FieldsCounterpartyType | false;
	Категория: {
		Клиент: boolean;
		Поставщик: boolean;
		Субподрядчик: boolean;
		Сотрудник: boolean;
	};
	Название: string | null;
	ПолноеНазвание: string | null;
	КороткоеНазвание: string | null;
	Телефон: string | null;
	АдресСайта: string | null;
	ЭлектроннаяПочта: string | null;
	ИНН: string | null;
	КПП: string | null;
	ОКПО: string | null;
	ОГРН: string | null;
	ОГРНИП: string | null;
	Адрес: {
		Юридический: string | null;
		Фактический: string | null;
		Почтовый: string | null;
	};
	Имя: string | null;
	Фамилия: string | null;
	Отчество: string | null;
	ФИО: string | null;
	Инициалы: string | null;
	ВЛице: string | null;
	Паспорт: {
		Серия: string | null;
		Номер: string | null;
		ДатаВыдачи: string | null;
		КемВыдан: string | null;
		КодПодразделения: string | null;
	};
	Счет: {
		Номер: string | null;
		КоррСчет: string | null;
		НазваниеБанка: string | null;
		БИК: string | null;
	};
}

export interface ContractFields {
	Номер: string | null;
	Дата: string | null;
	Сумма: number | null;
	СуммаПрописью: string | null;
	СрокДействияДни: number | null;
	СрокДействияДниПрописью: string | null;
	ДатаОкончания: string | null;
}

export interface AdditionalAgreementFields {
	Номер: string | null;
	Название: string | null;
	Дата: string | null;
	Текст: string | null;
	Сумма: number | null;
	СуммаПрописью: string | null;
	ИзмененияСрокаДни: number | null;
	ИзмененияСрокаДниПрописью: string | null;
}

export interface ConstructionProjectFields {
	Название: string | null;
	Описание: string | null;
	КрайнийСрок: string | null;
	Координаты: {
		Широта: number | null;
		Долгота: number | null;
	};
	Адрес: string | null;
	КадастровыйНомер: string | null;
	Метки: Record<string, boolean>;
}

export interface ArchitecturalProjectFields {
	Название: string | null;
	Описание: string | null;
	КрайнийСрок: string | null;
	Требования: string | null;
	ТехническиеХарактеристики: string | null;
	Метки: Record<string, boolean>;
}

export interface TechnicalAssignment {
	Строки: {
		Номер: number;
		Значение: string;
	}[];
}

export interface DocumentFields {
	Компания: LegalEntityFields;
	ДоговорПодряда: ContractFields;
	ДоговорПроектирование: ContractFields;
	ТехническоеЗадание: TechnicalAssignment;
	ДополнительноеСоглашение: AdditionalAgreementFields;
	СтроительныйПроект: ConstructionProjectFields;
	АрхитектурныйПроект: ArchitecturalProjectFields;
	Контрагент: CounterpartyFields;
	Правда: true;
	Ложь: false;
}
