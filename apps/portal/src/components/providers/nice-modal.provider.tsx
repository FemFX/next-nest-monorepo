'use client';

import type { PropsWithChildren } from 'react';

import NiceProvider from '@ebay/nice-modal-react';

export function NiceModalProvider({ children }: PropsWithChildren) {
	return <NiceProvider.Provider>{children} </NiceProvider.Provider>;
}
