'use client';

import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useGetUnitMeasure } from '@manage-easy/sdk/hooks/unitMeasures';

export function UnitMeasureHeaderNavBar({ id }: { id: number }) {
	const { data: title } = useGetUnitMeasure(id, {
		query: {
			select: (data) => data.title,
		},
	});

	return <HeaderNavBar title={title ?? 'Загрузка'} />;
}
