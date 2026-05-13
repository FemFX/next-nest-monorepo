'use client';

import { useGetContact } from '@manage-easy/sdk/hooks/contacts';

export function ContactNavBarTitle({
	contactId,
}: {
	contactId: number;
}) {
	const { data: title } = useGetContact(contactId, {
		query: { select: (data) => data.title },
	});

	return title ?? 'Загрузка...';
}
