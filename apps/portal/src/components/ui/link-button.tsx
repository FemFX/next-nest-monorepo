'use client';

import { Button, type ButtonLinkProps } from '@gravity-ui/uikit';
import Link from 'next/link';

export function LinkButton({
	prefetch,
	href,
	...props
}: ButtonLinkProps & {
	href: string;
	prefetch?: boolean;
}) {
	return (
		<Link legacyBehavior passHref href={href} prefetch={false}>
			<Button href={href} {...props} />
		</Link>
	);
}
