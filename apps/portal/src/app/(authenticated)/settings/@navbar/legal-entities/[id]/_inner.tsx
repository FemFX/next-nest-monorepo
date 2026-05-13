'use client';

import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useGetCompanyLegalEntity } from '@manage-easy/sdk/hooks/legalEntities';

export function LegalEntityHeaderNavBar({ id }: { id: number }) {
	const { data: title } = useGetCompanyLegalEntity(id, {
		query: {
			select: (data) => data.title,
		},
	});

	return <HeaderNavBar title={title ?? 'Загрузка'} />;
}
