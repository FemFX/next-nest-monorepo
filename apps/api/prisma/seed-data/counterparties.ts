import {
	CounterpartyCategory,
	CounterpartyType,
	PrismaClient,
} from '@prisma/client';

export async function seedCounterparties(prisma: PrismaClient) {
	await prisma.counterparty.createMany({
		data: [
			{
				id: 2,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Терем',
				fullName: 'Общество с ограниченной ответственностью "Терем',
				shortName: 'ООО "Терем',
				inn: '7729646148',
				kpp: '774950001',
				phone: '+7 (495) 775-20-20',
				legalAddress:
					'117418, город Москва, Нахимовский пр-кт, д. 47, эт 15 пом I ком 25',
				postalAddress:
					'117418, город Москва, Нахимовский пр-кт, д. 47, эт 15 пом I ком 25',
				actualAddress:
					'117418, город Москва, Нахимовский пр-кт, д. 47, эт 15 пом I ком 25',
			},
			{
				id: 3,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'ВсеИнструменты.ру',
				fullName: 'Общество с ограниченной ответственностью "ВсеИнструменты.ру',
				shortName: 'ООО "ВсеИнструменты.ру',
				inn: '7722753969',
				kpp: '997750001',
				ogrn: '1117746646269',
				email: 'info@vseinstrumenti.ru',
				phone: '+7 (495) 775-20-20',
				website: 'https://vseinstrumenti.ru',
				legalAddress:
					'109451, г. Москва, ул. Братиславская, д. 16, корпус 1, помещение 3',
				postalAddress:
					'109451, г. Москва, ул. Братиславская, д. 16, корпус 1, помещение 3',
				actualAddress:
					'109451, г. Москва, ул. Братиславская, д. 16, корпус 1, помещение 3',
			},
			{
				id: 4,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Окна столицы',
				fullName:
					'Общество с ограниченной ответственностью Производственная компания "ОКНА СТОЛИЦЫ',
				inn: '7702420143',
			},
			{
				id: 5,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Металлоторг',
				fullName: 'Акционерное общество "МЕТАЛЛОТОРГ',
				inn: '7118018781',
				kpp: '997350001',
			},
			{
				id: 6,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Металлист',
				fullName:
					'Общество с ограниченной ответственностью Производственное объединение "МЕТАЛЛИСТ',
				shortName: 'ПО "МЕТАЛЛИСТ',
				inn: '4025082394',
				kpp: '402501001',
				ogrn: '1054002517557',
				website: 'https://metallist.ru',
				legalAddress:
					'249020, Калужская область, Боровский р-н, д Добрино, 2-Й Восточный пр-д, влд. 2',
				postalAddress:
					'249020, Калужская область, Боровский р-н, д Добрино, 2-Й Восточный пр-д, влд. 2',
				actualAddress:
					'249020, Калужская область, Боровский р-н, д Добрино, 2-Й Восточный пр-д, влд. 2',
			},
			{
				id: 7,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Мармакс',
				fullName: 'Общество с ограниченной ответственностью "МАРМАКС',
				shortName: 'ООО "МАРМАКС',
				inn: '7722464540',
				kpp: '772201001',
			},
			{
				id: 8,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'СТД Петрович',
				fullName:
					'Общество с ограниченной ответственностью "Строительный торговый дом «Петрович»',
				shortName: 'ООО "СТД Петрович',
				inn: '7802348846',
				kpp: '997350001',
				ogrn: '1067847545655',
				email: 'info@petrovich.ru',
				phone: '+7 (812) 600-13-13',
				website: 'https://petrovich.ru',
				legalAddress:
					'192249, г. Санкт-Петербург, Софийская ул., д. 59, корп. 2, стр. 1, пом. 44',
				postalAddress:
					'192249, г. Санкт-Петербург, Софийская ул., д. 59, корп. 2, стр. 1, пом. 44',
				actualAddress:
					'192249, г. Санкт-Петербург, Софийская ул., д. 59, корп. 2, стр. 1, пом. 44',
			},
			{
				id: 9,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'МСМ',
				fullName: 'Общество с ограниченной ответственностью "МСМ',
				shortName: 'ООО "МСМ',
				inn: '5032321920',
				kpp: '503201001',
			},
			{
				id: 10,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Бетэко',
				fullName: 'Общество с ограниченной ответственностью "БЕТЭКО',
				shortName: 'ООО "БЕТЭКО',
			},
			{
				id: 11,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'ТД Каньон',
				fullName: 'Общество с ограниченной ответственностью "ТД Каньон',
				shortName: 'ООО "ТД Каньон',
				inn: '7717770310',
			},
			{
				id: 12,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Альянс Лес',
				fullName: 'Общество с ограниченной ответственностью "Альянс Лес',
				shortName: 'ООО "Альянс Лес',
				inn: '5047179225',
				kpp: '504701001',
			},
			{
				id: 13,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Прогресс',
				fullName: 'Общество с ограниченной ответственностью "ПРОГРЕСС',
				shortName: 'ООО "ПРОГРЕСС',
				inn: '5050120172',
				kpp: '505001001',
			},
			{
				id: 14,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Формгост',
				fullName: 'Общество с ограниченной ответственностью "Формгост',
				shortName: 'ООО "Формгост',
				inn: '5047153234',
				kpp: '774301001',
				ogrn: '1145047003551',
				okpo: '31886960',
				email: 'info@formgost.ru',
				phone: '+7 (495) 215-18-18',
				website: 'https://formgost.ru',
				legalAddress:
					'125212, Москва, Ленинградское шоссе, д.58, стр.7, 3 этаж, ком.11.',
				postalAddress:
					'125212, Москва, Ленинградское шоссе, д.58, стр.7, 3 этаж, ком.11.',
				actualAddress:
					'125212, Москва, Ленинградское шоссе, д.58, стр.7, 3 этаж, ком.11.',
			},
			{
				id: 15,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Союзспецодежда',
				fullName: 'Общество с ограниченной ответственностью "Союзспецодежда',
				shortName: 'ООО "Союзспецодежда',
				inn: '7718017941',
				kpp: '770501001',
				ogrn: '1037739415230',
				okpo: '16335949',
				email: '93367088@specodegda.ru',
				phone: '+7 (495) 153-53-77',
				website: 'https://specodegda.ru',
			},
			{
				id: 16,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Пионер',
				fullName: 'Общество с ограниченной ответственностью "Пионер',
				shortName: 'ООО "ПИОНЕР СПЕЦОДЕЖДА',
				inn: '9731101755',
				kpp: '773101001',
				ogrn: '1227700675575',
				okpo: '97758488',
				email: 'info@kpforma.ru',
				phone: '+7 (495) 505-50-91',
				website: 'https://kpforma.ru',
				legalAddress:
					'121354, г. Москва, вн. тер. г. муниципальный округ Можайский, ул. Гришина, д. 14, кв. 67',
				postalAddress:
					'121354, г. Москва, вн. тер. г. муниципальный округ Можайский, ул. Гришина, д. 14, кв. 67',
				actualAddress:
					'121354, г. Москва, вн. тер. г. муниципальный округ Можайский, ул. Гришина, д. 14, кв. 67',
			},
			{
				id: 17,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'М350',
				fullName: 'Общество с ограниченной ответственностью "М350',
				shortName: 'ОО "М350',
			},
			{
				id: 18,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Уникров',
				fullName: 'Общество с ограниченной ответственностью "УНИКРОВ',
				shortName: 'ООО "УНИКРОВ',
				inn: '7717780854',
			},
			{
				id: 19,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Профессионал',
				fullName: 'Общество с ограниченной ответственностью "ПРОФЕССИОНАЛ',
				shortName: 'ООО "ПРОФЕССИОНАЛ',
			},
			{
				id: 20,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Комус',
				fullName: 'Общество с ограниченной ответственностью "Комус',
				shortName: 'ООО "Комус',
				inn: '7721793895',
				kpp: '997350001',
				ogrn: '1137746399801',
				okpo: '17513028',
				email: 'news@list.komus.ru',
				phone: '+7 (495) 651-65-11',
				website: 'https://komus.ru',
				legalAddress:
					'111250, г. Москва, вн.тер.г. Муниципальный Округ Лефортово, проезд Завода Серп И Молот, д. 10, этаж 7, помещ./ком. XXXIX/23',
				postalAddress:
					'111250, г. Москва, вн.тер.г. Муниципальный Округ Лефортово, проезд Завода Серп И Молот, д. 10, этаж 7, помещ./ком. XXXIX/23',
				actualAddress:
					'111250, г. Москва, вн.тер.г. Муниципальный Округ Лефортово, проезд Завода Серп И Молот, д. 10, этаж 7, помещ./ком. XXXIX/23',
			},
			{
				id: 21,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Магистраль трейд',
				fullName: 'Общество с ограниченной ответственностью "МАГИСТРАЛЬ ТРЭЙД',
				shortName: 'ООО "МАГИСТРАЛЬ ТРЭЙД',
				inn: '5036131609',
				kpp: '503601001',
			},
			{
				id: 22,
				type: CounterpartyType.LegalEntity,
				categories: [CounterpartyCategory.Supplier],
				title: 'Электро-Ленд',
				fullName: 'Общество с ограниченной ответственностью "ЭЛЕКТРО ЛЭНД',
				shortName: 'ООО "ЭЛЕКТРО ЛЭНД',
				inn: '7721772856',
			},
		],
	});
	await prisma.$executeRaw`
  SELECT setval(
    pg_get_serial_sequence('"counterparties"', 'id'),
    (SELECT MAX(id) FROM "counterparties")
  );
`;
}
