'use client';

import './styles.css';
import { settings } from '@gravity-ui/date-utils';
import { configure } from '@gravity-ui/uikit';
import {
	GravityUIProvider,
	GravityUIProviderProps,
} from '@manage-easy/gravity-ui-extended/provider';

const locale = 'ru';

configure({ lang: locale });

void settings.loadLocale(locale).then(() => {
	settings.setLocale(locale);
});

export function UIProvider({
	children,
	isMobile,
	platform,
	useHistory,
	useLocation,
}: GravityUIProviderProps) {
	return (
		<GravityUIProvider
			isMobile={isMobile}
			platform={platform}
			useHistory={useHistory}
			useLocation={useLocation}
		>
			{children}
		</GravityUIProvider>
	);
}
