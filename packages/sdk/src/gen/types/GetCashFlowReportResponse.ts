import type { CashFlowReportItem } from './CashFlowReportItem';

export enum GetCashFlowReportResponseIcon {
	TrendingUp = 'TrendingUp',
	TrendingDown = 'TrendingDown',
	ArrowLeftRight = 'ArrowLeftRight',
}
export type GetCashFlowReportResponse = {
	/**
	 * @type string
	 */
	title: string;
	/**
	 * @type boolean | undefined
	 */
	isTotal?: boolean;
	/**
	 * @type boolean | undefined
	 */
	isTransfer?: boolean;
	/**
	 * @type boolean | undefined
	 */
	isBold?: boolean;
	/**
	 * @type string | undefined
	 */
	icon?: GetCashFlowReportResponseIcon;
	/**
	 * @type boolean | undefined
	 */
	isPercentage?: boolean;
	/**
	 * @type object | undefined
	 */
	months?: object;
	/**
	 * @type number | undefined
	 */
	total?: number;
	/**
	 * @type array | undefined
	 */
	subRows?: CashFlowReportItem[];
}[];
