'use client';

import {
	AdaptivityProvider,
	AppRoot,
	ConfigProvider,
	SSRWrapper,
} from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/cssm/styles/themes.css';
import { ReactNode } from 'react';

export function VKProvider({
	children,
	userAgent,
}: { children: ReactNode; userAgent: string }) {
	return (
		<SSRWrapper userAgent={userAgent}>
			<ConfigProvider colorScheme="light">
				<AdaptivityProvider>
					<AppRoot mode="partial">{children}</AppRoot>
				</AdaptivityProvider>
			</ConfigProvider>
		</SSRWrapper>
	);
}
