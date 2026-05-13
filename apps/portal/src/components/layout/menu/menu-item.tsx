'use client';

import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { usePathname } from 'next/navigation';

import { Link } from '@/components/ui/link';

export function MenuItem({
	label,
	href,
	active,
}: { label: string; href: string; active?: boolean }) {
	const pathname = usePathname();

	return (
		<Link
			href={href}
			className={cn(
				'px-[16px] py-[14px] transition-colors hover:bg-[#E5ECFF]',
				{ 'bg-[#E5ECFF]': pathname === href || active },
			)}
		>
			<Text variant="body-2" className="text-black! font-medium">
				{label}
			</Text>
		</Link>
	);
}
