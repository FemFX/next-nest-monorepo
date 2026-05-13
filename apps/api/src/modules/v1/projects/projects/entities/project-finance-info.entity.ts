import { Decimal } from '@prisma/client/runtime/library';

export class ProjectFinanceInfoEntity {
	income: number;
	outcome: number;
	margin: number;

	constructor(props: {
		income: Decimal;
		outcome: Decimal;
		margin: Decimal;
	}) {
		this.income = props.income.toNumber();
		this.outcome = props.outcome.toNumber();
		this.margin = props.margin.toNumber();
	}
}
