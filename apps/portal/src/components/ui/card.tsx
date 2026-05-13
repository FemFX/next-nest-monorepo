'use client';

import { Card as BaseCard, CardProps } from '@gravity-ui/uikit';
import { PropsWithChildren } from 'react';

export function Card({ children, ...props }: PropsWithChildren<CardProps>) {
	return <BaseCard {...props}>{children}</BaseCard>;
}
