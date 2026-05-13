'use client';

import {
	MobileProvider,
	type MobileProviderProps,
	ThemeProvider,
	type ThemeProviderProps,
	Toaster,
	ToasterProvider,
	type ToasterPublicMethods,
} from '@gravity-ui/uikit';
import { type PropsWithChildren, type RefObject } from 'react';

import '@gravity-ui/uikit/styles/fonts.css';
import '@gravity-ui/uikit/styles/styles.css';
import './styles.scss';

export type GravityUIProviderProps = PropsWithChildren<
	Pick<MobileProviderProps, 'platform' | 'useHistory' | 'useLocation'> & {
		isMobile: boolean;
	} & Pick<
			ThemeProviderProps,
			| 'direction'
			| 'theme'
			| 'systemLightTheme'
			| 'systemDarkTheme'
			| 'layout'
			| 'rootClassName'
			| 'scoped'
		> & {
			toasterRef?: RefObject<ToasterPublicMethods>;
		}
>;

const toaster = new Toaster();

export function GravityUIProvider({
	children,
	isMobile,
	platform,
	useHistory,
	useLocation,
	direction = 'ltr',
	theme = 'light',
	systemDarkTheme,
	systemLightTheme,
	scoped,
	rootClassName,
	layout,
}: GravityUIProviderProps) {
	return (
		<ThemeProvider
			direction={direction}
			theme={theme}
			systemDarkTheme={systemDarkTheme}
			systemLightTheme={systemLightTheme}
			scoped={scoped}
			rootClassName={rootClassName}
			layout={layout}
		>
			<MobileProvider
				mobile={isMobile}
				platform={platform}
				useLocation={useLocation}
				useHistory={useHistory}
			>
				<ToasterProvider toaster={toaster}>{children}</ToasterProvider>
			</MobileProvider>
		</ThemeProvider>
	);
}
