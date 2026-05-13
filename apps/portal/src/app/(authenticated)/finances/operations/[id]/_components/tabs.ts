export function getTransactionTabsInfo(transactionId: number) {
	const basePath = `/finances/operations/${transactionId}`;

	return {
		basePath,
		tabs: Object.keys(transactionTabMapper).map((tab) => ({
			pathname: `${basePath}/${tab}`,
			title: transactionTabMapper[tab as Exclude<TransactionTab, ''>],
		})),
	};
}

export type TransactionTab = '' | 'comments';

export const transactionTabMapper: Record<
	Exclude<TransactionTab, ''>,
	string
> = {
	comments: 'Комментарии',
};
