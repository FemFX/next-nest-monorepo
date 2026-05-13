'use client';

import { useGetSetting } from '@manage-easy/sdk/hooks/settings';
import { ConfigurationKey, SettingEntity } from '@manage-easy/sdk/types';

export const Title = ({ initialData }: { initialData: SettingEntity }) => {
	const { data } = useGetSetting(ConfigurationKey.PortalTitle, {
		query: {
			initialData,
			staleTime: 1000 * 60 * 60, // 1 час
			refetchOnWindowFocus: false,
		},
	});
	return (
		<span className="font-semibold">{data?.value || initialData.value}</span>
	);
};
