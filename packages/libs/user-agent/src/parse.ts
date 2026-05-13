'use server';

import { type RegexMap, UAParser, type UAParserProps } from 'ua-parser-js';
import {
	CLIs,
	Crawlers,
	Emails,
	ExtraDevices,
	Fetchers,
	InApps,
	Libraries,
	MediaPlayers,
} from 'ua-parser-js/extensions';
import { isChromeFamily, isFrozenUA } from 'ua-parser-js/helpers';

import { codeToCountry, codeToRegion } from './iso-3166';
import type { UserAgent } from './types';

const getParser = (headers?: Record<string, string>) =>
	new UAParser(
		[
			Crawlers as Partial<Record<UAParserProps, RegexMap>>,
			CLIs as Partial<Record<UAParserProps, RegexMap>>,
			Emails as Partial<Record<UAParserProps, RegexMap>>,
			ExtraDevices as Partial<Record<UAParserProps, RegexMap>>,
			InApps as Partial<Record<UAParserProps, RegexMap>>,
			MediaPlayers as Partial<Record<UAParserProps, RegexMap>>,
			Libraries as Partial<Record<UAParserProps, RegexMap>>,
			Fetchers as Partial<Record<UAParserProps, RegexMap>>,
		],
		headers,
	);

function isBot(ua: string): boolean {
	return /Googlebot|Mediapartners-Google|AdsBot-Google|googleweblight|Storebot-Google|Google-PageRenderer|Google-InspectionTool|Bingbot|BingPreview|Slurp|DuckDuckBot|baiduspider|yandex|sogou|LinkedInBot|bitlybot|tumblr|vkShare|quora link preview|facebookexternalhit|facebookcatalog|Twitterbot|applebot|redditbot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|ia_archiver/i.test(
		ua,
	);
}

export async function parseUserAgent(
	ua?: string | null,
	headers?: Record<string, string>,
	ip?: string,
	props?: {
		country?: string;
		city?: string;
		region?: string;
	},
): Promise<UserAgent> {
	const uaParser = getParser(headers);
	if (ua) {
		uaParser.setUA(ua);
	}
	const result = await (
		uaParser.getResult().withFeatureCheck() as UAParser.IResult
	).withClientHints();

	const isMobile = result.device.is('mobile');
	const isTablet = result.device.is('tablet');
	const isAndroid = result.os.is('Android');
	const isIOS = result.os.is('iOS');

	return {
		ua: result.ua,

		isBot: isBot(result.ua),
		isAppleSilicon:
			result.os.is('macOS') && (result.cpu.is('arm') || result.cpu.is('arm64')),
		isChromiumBased: isChromeFamily(result),
		isFrozen: isFrozenUA(result.ua),

		platform: isIOS ? 'ios' : isAndroid ? 'android' : 'browser',

		ip: ip || '-',

		country: props?.country ? codeToCountry(props.country) : '-',
		city:
			(props?.country && props?.region
				? codeToRegion(props.country, props.region) || props.city
				: undefined) ?? '-',

		browser: {
			name: result.browser.name,
			version: result.browser.version,
			major: result.browser.major,
			type: result.browser.type,
		},

		device: {
			isMobile,
			isTablet,
			isAndroid,
			isIOS,

			model: result.device.model,
			type: result.device.type,
			vendor: result.device.vendor,
		},

		engine: {
			name: result.engine.name,
			version: result.engine.version,
		},

		os: {
			name: result.os.name,
			version: result.os.version,
		},

		cpu: {
			architecture: result.cpu.architecture,
		},
	};
}
