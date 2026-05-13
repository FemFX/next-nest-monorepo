import { numberToWord } from '@manage-easy/number-to-word';
import { Prisma } from '@prisma/client';
import dayjs from 'dayjs';
import { ContractFields } from '../interfaces/fields.interface';
import { prepareDate } from '../utils/dates';
import { prepareString } from '../utils/strings';

const mockFields: ContractFields = {
	Номер: null,
	Дата: null,
	Сумма: null,
	СуммаПрописью: null,
	СрокДействияДни: null,
	СрокДействияДниПрописью: null,
	ДатаОкончания: null,
};

export function contractFieldsMapper(
	data: {
		number: string | null;
		date: Date | null;
		amount: Prisma.Decimal | null;
		duration: number | null;
	} | null,
): ContractFields {
	if (!data) {
		return mockFields;
	}

	const amount =
		!data.amount || data.amount.lte(0) ? null : data.amount.toNumber();

	const duration = !data.duration || data.duration <= 0 ? null : data.duration;

	return {
		Номер: prepareString(data.number),
		Дата: prepareDate(data.date),
		Сумма: amount,
		СуммаПрописью: amount ? numberToWord(amount) : null,
		СрокДействияДни: duration,
		СрокДействияДниПрописью: duration ? numberToWord(duration) : null,
		ДатаОкончания: prepareDate(
			data.date && duration
				? dayjs(data.date).add(duration, 'day').toDate()
				: null,
		),
	};
}
