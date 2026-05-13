import type { PropsWithChildren } from 'react';

import { Identity } from '@gravity-ui/illustrations';

import { CreateUserButton } from '@/app-configuration/create-buttons/create-user-button';
import { WithEmptyScreen } from '@/components/ui/empty-screen';

export function UsersCollectionWrapper({
	children,
	isEmpty,
}: PropsWithChildren<{ isEmpty: boolean }>) {
	return (
		<WithEmptyScreen
			action={<CreateUserButton />}
			description="Добавьте пользователя, чтобы начать работу"
			cover={<Identity height={250} />}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
		>
			{children}
		</WithEmptyScreen>
	);
}
