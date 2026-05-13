'use client';

import type { PropsWithChildren } from 'react';

import { Layout } from '@/components/layout';
import type { NavBarProps } from '@/components/layout/nav-bar';
import { useGetStage } from '@manage-easy/sdk/hooks/stages';

export function PlanPaymentLayout({
	children,
	planPaymentId,
	navBar,
}: PropsWithChildren<{
	planPaymentId: number;
	navBar?: NavBarProps;
}>) {
	const { data } = useGetStage(planPaymentId);

	return (
		<Layout
			navBar={{
				...navBar,
				title: data?.title ?? 'Загрузка...',
				top: {
					...navBar?.top,
					// right: <>{/* TODO */}</>,
				},
			}}
		>
			{children}
		</Layout>
	);
}
