'use client';

import { WithEmptyScreen } from '@/components/ui/empty-screen';
import { Feature } from '@gravity-ui/illustrations';

export const ComingSoon = () => {
	return (
		<WithEmptyScreen
			isEmpty
			title="Скоро будет..."
			cover={<Feature width={250} height={250} />}
		>
			TODO
		</WithEmptyScreen>
	);
};
