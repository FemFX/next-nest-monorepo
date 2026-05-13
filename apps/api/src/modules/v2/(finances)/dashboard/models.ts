import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { t } from 'src/libs/typebox';

export const BalanceDto = Type.Object({
	total: Type.Number(),
});

export function mapBalanceDto(total: Prisma.Decimal) {
	return {
		total: total.toNumber(),
	};
}
export const IncomeOutcomeWidgetEntryDto = Type.Object({
	date: t.Date(),
	value: Type.Number(),
});
export function mapIncomeOutcomeWidgetEntryDto(props: {
	date: Date;
	value: Prisma.Decimal;
}) {
	return {
		value: props.value.toNumber(),
		date: props.date,
	};
}
export const IncomeOutcomeWidgetEntriesDto = Type.Object({
	total: Type.Number(),
	data: Type.Array(IncomeOutcomeWidgetEntryDto),
});

export function mapIncomeOutcomeWidgetEntriesDto(props: {
	total: Prisma.Decimal;
	data: { date: Date; value: Prisma.Decimal }[];
}) {
	return {
		total: props.total.toNumber(),
		data: props.data.map(mapIncomeOutcomeWidgetEntryDto),
	};
}
