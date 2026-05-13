import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { TypeBox } from '@sinclair/typemap';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';
import {
	CreatePlanPaymentSchema,
	PlanPaymentSchema,
	mapPlanPayment,
	planPaymentInclude,
} from '../../../v3/(finances)/plan-payments/plan-payments.models';

export const projectAgreementInclude = {
	planPayments: {
		include: planPaymentInclude,
	},
	scan: { include: fileInclude },
	template: { include: fileInclude },
	specificationLines: { select: { action: true } },
} satisfies Prisma.ProjectAgreementInclude;

export type ProjectAgreementEntityProps = Prisma.ProjectAgreementGetPayload<{
	include: typeof projectAgreementInclude;
}>;

export const ProjectAgreementEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		number: Type.String({
			description: 'Номер дополнительного соглашения',
			minLength: 1,
		}),
		title: Type.String({
			description: 'Название дополнительного соглашения',
			minLength: 1,
			maxLength: 255,
		}),
		documentText: Type.String({
			description: 'Текст документа',
			minLength: 1,
		}),
		durationChange: Type.Number({
			description: 'Изменение срока в днях',
			// default: 0,
		}),
		amountChange: Type.Number({
			description: 'Изменение суммы',
			// default: 0,
		}),
		termsChanged: Type.Boolean({
			description: 'Указывает, были ли изменены условия',
			// default: false,
		}),
		newTermsAdded: Type.Boolean({
			description: 'Указывает, были ли добавлены новые условия',
			// default: false,
		}),
		signedDate: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Дата подписания соглашения',
			}),
		),
		isPaid: Type.Boolean({
			description: 'Указывает, оплачено ли соглашение',
		}),
		planPayments: Type.Array(TypeBox(PlanPaymentSchema), {
			description: 'Список этапов оплаты',
		}),
		template: Nullable(FileEntity, {
			description: 'Шаблон файла дополнительного соглашения',
		}),
		scan: Nullable(FileEntity, {
			description: 'Скан подписанного дополнительного соглашения',
		}),
		isSigned: Type.Boolean({ default: false }),
		projectId: idType({
			description: 'Идентификатор проекта, к которому относится соглашение',
		}),
	}),
]);

export function mapProjectAgreement(
	props: ProjectAgreementEntityProps,
): typeof ProjectAgreementEntity.static {
	const planPayments = props.planPayments.map((payment) =>
		mapPlanPayment(payment),
	);
	return {
		...props,
		newTermsAdded: props.specificationLines.some((e) => e.action === 'Added'),
		termsChanged: props.specificationLines.some((e) => e.action === 'Changed'),
		amountChange: props.amountChange.toNumber(),
		planPayments,
		isPaid: planPayments.every((e) => e.isPaid),
		template: props.template ? mapFile(props.template) : undefined,
		scan: props.scan ? mapFile(props.scan) : undefined,
	};
}
export const NewItem = Type.Object({ value: Type.String() });
export const ChangedItem = Type.Object({
	lineId: idType(),
	value: Type.String(),
});

export const CreateProjectAgreementDto = Type.Composite([
	Type.Pick(ProjectAgreementEntity, [
		'number',
		'title',
		'documentText',
	] as const),
	Type.Partial(
		Type.Composite([
			Type.Pick(ProjectAgreementEntity, [
				'durationChange',
				'amountChange',
				'signedDate',
			] as const),
			Type.Object({
				payments: Type.Array(TypeBox(CreatePlanPaymentSchema)),
				changedItems: Type.Array(ChangedItem),
				newItems: Type.Array(NewItem),
				isSigned: Type.Boolean(),
			}),
		]),
	),
]);

export const UpdateProjectAgreementDto = Type.Partial(
	Type.Pick(ProjectAgreementEntity, [
		'number',
		'title',
		'documentText',
		'durationChange',
		'amountChange',
		'signedDate',
		'isSigned',
	] as const),
);
