import { Prisma } from '@prisma/client';

import { createZodDto } from '@anatine/zod-nestjs';
import { z } from '../../../../v3/lib/z';
import { BaseSchema, id } from '../../../../v3/schemas/base';
import { FinancialArticleSchema } from '../financial-articles/financial-articles.models';
import { getTransactionTitle } from '../transactions/utils/get-transaction-title';

export const cashFlowInclude = {
	article: true,
	transaction: {
		select: { amount: true, date: true, comment: true, type: true },
	},
	project: { select: { title: true } },
	architecturalProject: { select: { title: true } },
	paymentStage: { select: { title: true } },
	projectStage: { select: { stage: { select: { title: true } } } },
} satisfies Prisma.CashFlowInclude;

export type CashFlowEntityProps = Prisma.CashFlowGetPayload<{
	include: typeof cashFlowInclude;
}>;

export const CashFlowSchema = BaseSchema.extend({
	amount: z
		.number()
		.nonnegative('Сумма должна быть неотрицательной')
		.describe('Сумма'),
	comment: z
		.string()
		.max(255, { message: 'Максимальная длина 255 символов' })
		.describe('Комментарий'),
	transactionId: id.describe('Идентификатор транзакции'),
	articleId: id.nullish().describe('Идентификатор статьи учета'),
	article: FinancialArticleSchema.nullish(),
	projectId: id.nullish().describe('Идентификатор проекта'),
	architecturalProjectId: id
		.nullish()
		.describe('Идентификатор архитектурного проекта'),
	entityTitle: z.string().nullish().describe('Название связи'),
	planPaymentId: id.nullish().describe('Идентификатор планового платежа'),
	paymentStageId: id.nullish().describe('Идентификатор этапа оплаты'),
	projectStageId: id.nullish().describe('Идентификатор этапа проекта'),
	paymentStageTitle: z.string().optional().describe('Название этапа оплаты'),
	projectStageTitle: z.string().optional().describe('Название этапа проекта'),
	transactionTitle: z.string().describe('Название транзакции'),
	transactionComment: z.string().optional().describe('Примечание к транзакции'),
	accrualDate: z.coerce
		.date()
		.describe('Дата начисления в формате ISO 8601')
		.openapi({
			type: 'string',
			format: 'date-time',
		}),
}).describe('Запись о движении денежных средств');

export class CashFlowEntity extends createZodDto(CashFlowSchema) {}

export function mapCashFlow(props: CashFlowEntityProps): CashFlowEntity {
	let entityTitle: string | undefined = undefined;
	if (props.projectId && props.project) {
		entityTitle = props.project.title;
	} else if (props.architecturalProjectId && props.architecturalProject) {
		entityTitle = props.architecturalProject.title;
	}
	return {
		...props,
		amount: props.amount.toNumber(),
		entityTitle,
		projectStageTitle: props.projectStage?.stage.title,
		paymentStageTitle: props.paymentStage?.title,
		transactionTitle: getTransactionTitle(props.transaction),
		transactionComment: props.transaction.comment ?? undefined,
	};
}

export const CreateCashFlowSchema = CashFlowSchema.pick({
	amount: true,
	comment: true,
	transactionId: true,
	articleId: true,
	projectId: true,
	architecturalProjectId: true,
	planPaymentId: true,
	paymentStageId: true,
	projectStageId: true,
	accrualDate: true,
}).partial({
	comment: true,
});

export class CreateCashFlowDto extends createZodDto(CreateCashFlowSchema) {}

export const UpdateCashFlowSchema = CreateCashFlowSchema.omit({
	transactionId: true,
}).partial();

export class UpdateCashFlowDto extends createZodDto(UpdateCashFlowSchema) {}

export const BulkUpdateCashFlowSchema = z
	.object({
		ids: z.array(id).min(1, 'Необходим хотя бы один ID'),
		data: UpdateCashFlowSchema,
	})
	.describe('Массовое обновление записей ДДС');

export class BulkUpdateCashFlowDto extends createZodDto(
	BulkUpdateCashFlowSchema,
) {}
