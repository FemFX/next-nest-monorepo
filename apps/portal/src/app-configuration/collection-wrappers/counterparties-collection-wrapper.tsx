import type { PropsWithChildren } from 'react';

import { Identity } from '@gravity-ui/illustrations';

import { CreateCounterpartyButton } from '@/app-configuration/create-buttons/create-counterparty-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function CounterpartiesCollectionWrapper({
	children,
	isEmpty,
}: PropsWithChildren<{ isEmpty: boolean }>) {
	return (
		<WithEmptyScreen
			action={<CreateCounterpartyButton />}
			description="Добавьте контрагента, чтобы начать работу"
			cover={<Identity height={250} />}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
		>
			{children}
		</WithEmptyScreen>
	);
}
