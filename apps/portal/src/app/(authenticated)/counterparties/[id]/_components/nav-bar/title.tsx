'use client';

import { useGetCounterparty } from '@manage-easy/sdk/hooks/counterparties';

export function CounterpartyNavBarTitle({
	counterpartyId,
}: {
	counterpartyId: number;
}) {
	const { data: title } = useGetCounterparty(counterpartyId, {
		query: { select: (data) => data.title },
	});

	return title ?? 'Загрузка...';
}
