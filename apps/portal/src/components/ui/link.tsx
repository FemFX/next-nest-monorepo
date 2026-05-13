import { forwardRef } from 'react';

import { withNaming } from '@bem-react/classname';
import type { LinkProps, LinkView } from '@gravity-ui/uikit';
import NextLink from 'next/link';

export const Link = forwardRef<
	HTMLAnchorElement,
	Omit<LinkProps, 'href'> & {
		href: string;
		prefetch?: boolean;
	}
>(
	(
		{
			view = 'normal',
			visitable,
			target,
			rel,
			children,
			className,
			qa,
			href,
			...props
		},
		ref,
	) => (
		<NextLink
			{...props}
			ref={ref}
			data-qa={qa}
			href={href}
			rel={target === '_blank' && !rel ? 'noopener noreferrer' : rel}
			className={withNaming({ n: 'g-', e: '__', m: '_' })('link')(
				{ view, visitable },
				className,
			)}
			prefetch={false}
		>
			{children}
		</NextLink>
	),
);

export type { LinkView, LinkProps };
