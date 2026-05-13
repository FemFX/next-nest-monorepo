'use client';

import type { PropsWithChildren, ReactNode } from 'react';

import { configure as configureEditor } from '@gravity-ui/markdown-editor';

configureEditor({ lang: 'ru' });

import './styles.css';

export function MarkdownProvider({
	children,
}: PropsWithChildren<{
	children: ReactNode;
}>) {
	return <>{children}</>;
}
