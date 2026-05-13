'use client';

import { type ComponentRef, forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@manage-easy/cn';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';

const ScrollArea = forwardRef<
	ComponentRef<typeof ScrollAreaPrimitive.Root>,
	ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root> & {
		orientation?: 'vertical' | 'horizontal';
	}
>(({ className, children, ...props }, ref) => (
	<ScrollAreaPrimitive.Root
		ref={ref}
		className={cn('relative overflow-hidden', className)}
		{...props}
	>
		<ScrollAreaPrimitive.Viewport className="size-full rounded-[inherit]">
			{children}
		</ScrollAreaPrimitive.Viewport>
		<ScrollBar />
		<ScrollAreaPrimitive.Corner />
	</ScrollAreaPrimitive.Root>
));

const ScrollBar = forwardRef<
	ComponentRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
	ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
	<ScrollAreaPrimitive.ScrollAreaScrollbar
		ref={ref}
		orientation={orientation}
		className={cn(
			'duration-[0.2s] z-1000 flex touch-none select-none transition-[color]',
			{
				'h-full w-2.5 p-px border-l-transparent border-l border-solid':
					orientation === 'vertical',
				'h-2.5 flex flex-col p-px border-t-transparent border-t border-solid':
					orientation === 'horizontal',
			},
			className,
		)}
		{...props}
	>
		<ScrollAreaPrimitive.ScrollAreaThumb className="flex-1 rounded-full bg-[#ccc]" />
	</ScrollAreaPrimitive.ScrollAreaScrollbar>
));

export { ScrollArea, ScrollBar };
