'use client';
import { useGetBalance } from '@manage-easy/sdk/hooks/finances';
import { formatPrice } from '@manage-easy/utils';

export function BalanceWidgetTotal() {
	const { data } = useGetBalance();

	return formatPrice(data?.total ?? 0);
}
