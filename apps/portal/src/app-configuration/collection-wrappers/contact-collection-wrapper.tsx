import type { PropsWithChildren } from 'react';

import { Identity } from '@gravity-ui/illustrations';

import { WithEmptyScreen } from '@/components/ui/empty-screen';

import { CreateContactButton } from '../create-buttons/create-contact-button';

export function ContactsCollectionWrapper({
	children,
	isEmpty,
}: PropsWithChildren<{ isEmpty: boolean }>) {
	return (
		<WithEmptyScreen
			action={<CreateContactButton />}
			description="Добавьте контакт, чтобы начать работу"
			cover={<Identity height={250} />}
			title="Пока что здесь ничего нет"
			isEmpty={isEmpty}
		>
			{children}
		</WithEmptyScreen>
	);
}
