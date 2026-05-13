'use client';

import type React from 'react';
import { useEffect, useState } from 'react';

export interface ClientOnlyProps {
	children: React.ReactNode;
	fallback?: React.ReactNode;
}

export const ClientOnly = ({
	children,
	fallback,
}: ClientOnlyProps): React.ReactNode => {
	const [hasMounted, setHasMounted] = useState(false);

	useEffect(() => {
		setHasMounted(true);
	}, []);

	if (!hasMounted) {
		return fallback || null;
	}

	return <>{children}</>;
};
