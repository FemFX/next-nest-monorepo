import { createZodDto } from '@anatine/zod-nestjs';
import { FinancialAccountType, Prisma } from '@prisma/client';
import { getValues } from '../../../../v3/lib/enum';
import { z } from '../../../../v3/lib/z';
import { BaseSchema } from '../../../../v3/schemas/base';

export const financialAccountInclude = {
	incomeTransactions: { select: { amount: true } },
	outcomeTransactions: { select: { amount: true } },
} satisfies Prisma.FinancialAccountInclude;

export type FinancialAccountEntityProps = Prisma.FinancialAccountGetPayload<{
	include: typeof financialAccountInclude;
}>;

export const FinancialAccountSchema = BaseSchema.extend({
	type: z.enum(getValues(FinancialAccountType)).describe('Тип счета'),
	title: z.string().min(1).max(255).describe('Название'),
	correspondentAccount: z.string().length(20).nullish().describe('Корр. счет'),
	number: z.string().length(20).nullish().describe('Номер счета'),
	bankCode: z.string().length(9).nullish().describe('БИК'),
	bankName: z.string().max(255).nullable().describe('Название банка'),
	initialBalance: z.number().describe('Начальный баланс'),
	currentBalance: z.number().describe('Текущий баланс'),
})
	.describe('Финансовый счет')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/FinancialAccountType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class FinancialAccountEntity extends createZodDto(
	FinancialAccountSchema,
) {}

export const FinancialAccountSimpleSchema = FinancialAccountSchema.omit({
	initialBalance: true,
	currentBalance: true,
}).describe('Финансовый счет без данных о балансе');

export function mapFinancialAccount({
	initialBalance,
	incomeTransactions,
	outcomeTransactions,
	...props
}: FinancialAccountEntityProps): FinancialAccountEntity {
	const totalIncome = incomeTransactions.reduce(
		(a, b) => a.add(b.amount),
		new Prisma.Decimal(0),
	);
	const totalOutcome = outcomeTransactions.reduce(
		(a, b) => a.add(b.amount),
		new Prisma.Decimal(0),
	);

	return {
		...props,
		initialBalance: initialBalance.toNumber(),
		currentBalance: initialBalance
			.add(totalIncome)
			.minus(totalOutcome)
			.toNumber(),
	};
}

export const CreateFinancialAccountSchema = FinancialAccountSchema.pick({
	type: true,
	title: true,
	correspondentAccount: true,
	number: true,
	bankCode: true,
	bankName: true,
	initialBalance: true,
})
	.partial({
		initialBalance: true,
	})
	.describe('Схема для создания финансового счета')
	.openapi({
		properties: {
			type: {
				$ref: '#/components/schemas/FinancialAccountType',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class CreateFinancialAccountDto extends createZodDto(
	CreateFinancialAccountSchema,
) {}

export const UpdateFinancialAccountSchema =
	CreateFinancialAccountSchema.partial()
		.describe('Схема для обновления финансового счета')
		.openapi({
			properties: {
				type: {
					$ref: '#/components/schemas/FinancialAccountType',
					type: undefined,
					enum: undefined,
					description: undefined,
				},
			},
		});

export class UpdateFinancialAccountDto extends createZodDto(
	UpdateFinancialAccountSchema,
) {}
