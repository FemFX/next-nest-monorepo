import type { AvatarProps } from '@gravity-ui/uikit';

export type AvatarStackOverlapSize = 's' | 'm' | 'l';

export interface AvatarStackProps {
	items: (
		| ((
				| {
						image?: string;
						name: string;
				  }
				| {
						image: string;
						name?: string;
				  }
				| {
						image: string;
						name: string;
				  }
		  ) & {
				id: string | number;
				className?: string;
		  })
		| {
				id: string | number;
				className?: string;
		  }
	)[];

	avatarProps?: Omit<AvatarProps, 'imgUrl' | 'text'>;

	/** Amount of items that should be visible */
	displayCount?: number;
	className?: string;

	wide?: boolean;
}
export interface DynamicAvatarStackProps {
	items: number[];

	avatarProps?: Omit<AvatarProps, 'imgUrl' | 'text'>;

	/** Amount of items that should be visible */
	displayCount?: number;
	className?: string;

	wide?: boolean;
}
