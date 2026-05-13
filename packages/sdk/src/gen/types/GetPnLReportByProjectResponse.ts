import type { PnLReportItem } from './PnLReportItem';

export type GetPnLReportByProjectResponse = {
	/**
	 * @type string
	 */
	title: string;
	/**
	 * @type string | undefined
	 */
	icon?: string;
	/**
	 * @type boolean | undefined
	 */
	isTotal?: boolean;
	/**
	 * @type boolean | undefined
	 */
	isBold?: boolean;
	/**
	 * @type boolean | undefined
	 */
	isPercentage?: boolean;
	/**
	 * @type object
	 */
	months: object;
	/**
	 * @type number | undefined
	 */
	total?: number;
	/**
	 * @type array | undefined
	 */
	subRows?: PnLReportItem[];
}[];
