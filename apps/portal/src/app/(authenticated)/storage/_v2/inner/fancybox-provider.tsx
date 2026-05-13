'use client';

import { Fancybox as NativeFancybox } from '@fancyapps/ui';
import { PropsWithChildren, useEffect } from 'react';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

import { OptionsType } from '@fancyapps/ui/types/Fancybox/options';

interface Props {
	options?: Partial<OptionsType>;
}

export function FancyboxProvider({
	children,
	options,
}: PropsWithChildren<Props>) {
	useEffect(() => {
		const selector = '[data-fancybox]';
		NativeFancybox.bind(selector, options || {});

		const preventEscapePropagation = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && NativeFancybox.getInstance()) {
				event.stopPropagation();
				event.preventDefault();
			}
		};

		document.addEventListener('keydown', preventEscapePropagation, true);

		return () => {
			NativeFancybox.unbind(selector);
			document.removeEventListener('keydown', preventEscapePropagation, true);
		};
	}, [options]);

	return <>{children}</>;
}
