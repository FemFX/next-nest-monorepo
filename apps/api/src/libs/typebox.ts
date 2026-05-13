import {
	ArrayOptions,
	BigIntOptions,
	DateOptions,
	IntegerOptions,
	Kind,
	NumberOptions,
	Static,
	TArray,
	TBigInt,
	TDate,
	TInteger,
	TypeRegistry,
} from '@sinclair/typebox';
import {
	FormatRegistry,
	ObjectOptions,
	type SchemaOptions,
	TBoolean,
	TNumber,
	TObject,
	TProperties,
	type TSchema,
	Type,
} from '@sinclair/typebox';
import { TypeSystem } from '@sinclair/typebox/system';

import { UnprocessableEntityException } from '@nestjs/common';
import {
	type TypeCheck,
	TypeCompiler,
	type ValueError,
} from '@sinclair/typebox/compiler';
import { Value } from '@sinclair/typebox/value';
import { TypeBox } from '@sinclair/typemap';
import { BaseSchema } from '../v3/schemas/base';
import { OptionsItemSchema } from '../v3/schemas/options-item';

function validateNumber(): boolean {
	return true;
}

const BYTE =
	/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;

function byte(str: string): boolean {
	BYTE.lastIndex = 0;
	return BYTE.test(str);
}

const MIN_INT32 = -(2 ** 31);
const MAX_INT32 = 2 ** 31 - 1;

function validateInt32(value: number): boolean {
	return Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32;
}

function validateInt64(value: number): boolean {
	// JSON and javascript max Int is 2**53, so any int that passes isInteger is valid for Int64
	return Number.isInteger(value);
}

const NOT_URI_FRAGMENT = /[\/:]/;
const URI =
	/^[a-z][a-z0-9+\-.]*:(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:)?[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@\/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@\/?]|%[0-9a-f]{2})*)?$/i;

function uri(str: string): boolean {
	// http://jmrware.com/articles/2009/uri_regexp/URI_regex.html + optional protocol + required "."
	return NOT_URI_FRAGMENT.test(str) && URI.test(str);
}

const TIME = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;

function getTime(strictTimeZone?: boolean): (str: string) => boolean {
	return function time(str: string): boolean {
		const matches: string[] | null = TIME.exec(str);
		if (!matches) return false;
		const hr: number = +(matches[1] as string);
		const min: number = +(matches[2] as string);
		const sec: number = +(matches[3] as string);
		const tz: string | undefined = matches[4];
		const tzSign: number = matches[5] === '-' ? -1 : 1;
		const tzH: number = +(matches[6] || 0);
		const tzM: number = +(matches[7] || 0);
		if (tzH > 23 || tzM > 59 || (strictTimeZone && !tz)) return false;
		if (hr <= 23 && min <= 59 && sec < 60) return true;
		// leap second
		const utcMin = min - tzM * tzSign;
		const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
		return (
			(utcHr === 23 || utcHr === -1) &&
			(utcMin === 59 || utcMin === -1) &&
			sec < 61
		);
	};
}

function isLeapYear(year: number): boolean {
	// https://tools.ietf.org/html/rfc3339#appendix-C
	return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

const DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
const DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function date(str: string): boolean {
	// full-date from http://tools.ietf.org/html/rfc3339#section-5.6
	const matches: string[] | null = DATE.exec(str);
	if (!matches) return false;
	const year: number = +(matches[1] as string);
	const month: number = +(matches[2] as string);
	const day: number = +(matches[3] as string);
	return (
		month >= 1 &&
		month <= 12 &&
		day >= 1 &&
		day <= (month === 2 && isLeapYear(year) ? 29 : (DAYS[month] as number))
	);
}

const DATE_TIME_SEPARATOR = /t|\s/i;
function getDateTime(strictTimeZone?: boolean): (str: string) => boolean {
	const time = getTime(strictTimeZone);

	return function date_time(str: string): boolean {
		// http://tools.ietf.org/html/rfc3339#section-5.6
		const dateTime: string[] = str.split(DATE_TIME_SEPARATOR);
		return (
			dateTime.length === 2 &&
			date(dateTime[0] as string) &&
			time(dateTime[1] as string)
		);
	};
}

const Z_ANCHOR = /[^\\]\\Z/;
function regex(str: string): boolean {
	if (Z_ANCHOR.test(str)) return false;
	try {
		new RegExp(str);
		return true;
	} catch (e) {
		return false;
	}
}

const fullFormats = {
	// date: http://tools.ietf.org/html/rfc3339#section-5.6
	date,
	// date-time: http://tools.ietf.org/html/rfc3339#section-5.6
	time: getTime(true),
	'date-time': getDateTime(true),
	'iso-time': getTime(false),
	'iso-date-time': getDateTime(false),
	// duration: https://tools.ietf.org/html/rfc3339#appendix-A
	duration:
		/^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
	uri,
	'uri-reference':
		/^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:)?[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@\/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@\/?]|%[0-9a-f]{2})*)?$/i,
	// uri-template: https://tools.ietf.org/html/rfc6570
	'uri-template':
		// biome-ignore lint: reason
		/^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#.\/;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*})*$/i,
	// For the source: https://gist.github.com/dperini/729294
	// For test cases: https://mathiasbynens.be/demo/url-regex
	url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4])|(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*\.[a-z\u{00a1}-\u{ffff}]{2,})(?::\d{2,5})?(?:\/\S*)?$/iu,
	email:
		/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
	hostname:
		/^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
	// optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
	ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
	ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:)(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
	regex,
	// uuid: http://tools.ietf.org/html/rfc4122
	uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
	// JSON-pointer: https://tools.ietf.org/html/rfc6901
	// uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
	'json-pointer': /^(?:\/(?:[^~/]|~0|~1)*)*$/,
	'json-pointer-uri-fragment':
		/^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
	// relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
	'relative-json-pointer': /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
	// the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
	// byte: https://github.com/miguelmota/is-base64
	byte,
	// signed 32 bit integer
	int32: { type: 'number', validate: validateInt32 },
	// signed 64 bit integer
	int64: { type: 'number', validate: validateInt64 },
	// C-type float
	float: { type: 'number', validate: validateNumber },
	// C-type double
	double: { type: 'number', validate: validateNumber },
	// hint to the UI to hide input strings
	password: true,
	// unchecked string payload
	binary: true,
} as const;

const isISO8601 =
	/(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))/;
const isFormalDate =
	/(?:Sun|Mon|Tue|Wed|Thu|Fri|Sat)\s(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s\d{2}\s\d{4}\s\d{2}:\d{2}:\d{2}\sGMT[+\-]\d{4}\s\([^)]+\)/;
const isShortenDate =
	/^(?:(?:0?[1-9]|[12][0-9]|3[01])[\/\s-](?:0?[1-9]|1[0-2])[\/\s-](?:19|20)\d{2}|(?:19|20)\d{2}[\/\s-](?:0?[1-9]|1[0-2])[\/\s-](?:0?[1-9]|[12][0-9]|3[01]))(?:\s(?:1[012]|0?[1-9]):[0-5][0-9](?::[0-5][0-9])?(?:\s[AP]M)?)?$/;

const _validateDate = fullFormats.date;
const _validateDateTime = fullFormats['date-time'];

if (!FormatRegistry.Has('date'))
	TypeSystem.Format('date', (value: string) => {
		// Remove quote from stringified date
		const temp = value.replace(/"/g, '');

		if (
			isISO8601.test(temp) ||
			isFormalDate.test(temp) ||
			isShortenDate.test(temp) ||
			_validateDate(temp)
		) {
			const date = new Date(temp);
			if (!Number.isNaN(date.getTime())) return true;
		}

		return false;
	});

if (!FormatRegistry.Has('date-time'))
	TypeSystem.Format('date-time', (value: string) => {
		// Remove quote from stringified date
		const temp = value.replace(/"/g, '');

		if (
			isISO8601.test(temp) ||
			isFormalDate.test(temp) ||
			isShortenDate.test(temp) ||
			_validateDateTime(temp)
		) {
			const date = new Date(temp);
			if (!Number.isNaN(date.getTime())) return true;
		}

		return false;
	});

for (const formatEntry of Object.entries(fullFormats)) {
	const [formatName, formatValue] = formatEntry;

	if (!FormatRegistry.Has(formatName)) {
		if (formatValue instanceof RegExp)
			TypeSystem.Format(formatName, (value) => formatValue.test(value));
		else if (typeof formatValue === 'function')
			TypeSystem.Format(formatName, formatValue);
	}
}

const t = Object.assign({}, Type);

export namespace ElysiaTypeOptions {
	export type Numeric = NumberOptions;
}

if (!FormatRegistry.Has('numeric'))
	FormatRegistry.Set('numeric', (value) => !!value && !Number.isNaN(+value));

if (!FormatRegistry.Has('integer'))
	FormatRegistry.Set('integer', (value) => !!value && Number.isInteger(+value));

if (!FormatRegistry.Has('boolean'))
	FormatRegistry.Set(
		'boolean',
		(value) => value === 'true' || value === 'false',
	);

if (!FormatRegistry.Has('ObjectString'))
	FormatRegistry.Set('ObjectString', (value) => {
		let start = value.charCodeAt(0);

		// If starts with ' ', '\t', '\n', then trim first
		if (start === 9 || start === 10 || start === 32)
			start = value.trimStart().charCodeAt(0);

		if (start !== 123 && start !== 91) return false;

		try {
			JSON.parse(value);

			return true;
		} catch {
			return false;
		}
	});

if (!FormatRegistry.Has('ArrayString'))
	FormatRegistry.Set('ArrayString', (value) => {
		let start = value.charCodeAt(0);

		// If starts with ' ', '\t', '\n', then trim first
		if (start === 9 || start === 10 || start === 32)
			start = value.trimStart().charCodeAt(0);

		if (start !== 123 && start !== 91) return false;

		try {
			JSON.parse(value);

			return true;
		} catch {
			return false;
		}
	});

TypeRegistry.Set<TUnionEnum>('UnionEnum', (schema, value) => {
	return (
		(typeof value === 'number' ||
			typeof value === 'string' ||
			value === null) &&
		schema.enum.includes(value as never)
	);
});

export type TEnumValue = number | string | null;

export interface TUnionEnum<
	T extends TEnumValue[] | Readonly<TEnumValue[]> = [TEnumValue],
> extends TSchema {
	type?: 'number' | 'string' | 'null';
	[Kind]: 'UnionEnum';
	static: T[number];
	enum: T;
}

export const ElysiaType = {
	Reference: <T>(id: string, options?: SchemaOptions) => {
		return t.Unsafe<T>(
			Type.Any({
				$ref: `#/components/schemas/${id}`,
				...options,
			}),
		);
	},
	Numeric: (property?: NumberOptions) => {
		const schema = Type.Number(property);

		return t
			.Transform(
				t.Union(
					[
						t.String({
							format: 'numeric',
						}),
						t.Number(property),
					],
					property,
				),
			)
			.Decode((value) => {
				const number = +value;
				if (Number.isNaN(number)) return value;

				if (property && !Value.Check(schema, number))
					throw new UnprocessableEntityException();

				return number;
			})
			.Encode((value) => value) as unknown as TNumber;
	},
	Integer: (property?: IntegerOptions): TInteger => {
		const schema = Type.Integer(property);

		return t
			.Transform(
				t.Union(
					[
						t.String({
							format: 'integer',
						}),
						t.Number(property),
					],
					property,
				),
			)
			.Decode((value) => {
				const number = +value;

				if (!Value.Check(schema, number))
					throw new UnprocessableEntityException();

				return number;
			})
			.Encode((value) => value) as unknown as TInteger;
	},
	BigInt: (property?: BigIntOptions) => {
		const schema = Type.BigInt(property);

		return t
			.Transform(
				t.Union([
					t.String({ ...property }),
					t.Number({ format: 'bigint' }),
					schema,
				]),
			)
			.Decode((value) => {
				const number = BigInt(value);
				if (Number.isNaN(number)) return value;

				if (property && !Value.Check(schema, number))
					throw new UnprocessableEntityException();

				return number;
			})
			.Encode((value) => BigInt(value).toString()) as unknown as TBigInt;
	},
	Date: (property?: DateOptions) => {
		const schema = Type.Date(property);

		return t
			.Transform(
				t.Union(
					[
						t.String({
							format: 'date',
							examples: ['2025-01-01T01:10:10.100Z'],
							...property,
						}),
						t.String({
							format: 'date-time',
							examples: ['2025-01-01T01:10:10.100Z'],
							...property,
						}),
						t.Number(),
						schema,
					],
					property,
				),
			)
			.Decode((value) => {
				if (typeof value === 'number') {
					const date = new Date(value);

					if (!Value.Check(schema, date))
						throw new UnprocessableEntityException();

					return date;
				}

				const date = new Date(value);

				if (!Value.Check(schema, date))
					throw new UnprocessableEntityException();

				return date;
			})
			.Encode((value) => {
				return value.toISOString();
			}) as unknown as TDate;
	},
	BooleanString: (property?: SchemaOptions) => {
		const schema = Type.Boolean(property);

		return t
			.Transform(
				t.Union(
					[
						t.Boolean(property),
						t.String({
							format: 'boolean',
						}),
					],
					property,
				),
			)
			.Decode((value) => {
				if (typeof value === 'string') return value === 'true';

				if (value !== undefined && !Value.Check(schema, value))
					throw new UnprocessableEntityException();

				return value;
			})
			.Encode((value) => value) as unknown as TBoolean;
	},
	ObjectString: <T extends TProperties>(
		properties: T,
		options?: ObjectOptions,
	) => {
		const schema = t.Object(properties, options);
		const defaultValue = JSON.stringify(Value.Create(schema));

		let compiler: TypeCheck<TObject<T>>;
		try {
			compiler = TypeCompiler.Compile(schema);
		} catch {
			// Nothing
		}

		return t
			.Transform(
				t.Union([
					t.String({
						format: 'ObjectString',
					}),
					schema,
				]),
			)
			.Decode((value) => {
				if (typeof value === 'string') {
					if (value.charCodeAt(0) !== 123)
						throw new UnprocessableEntityException();

					try {
						// biome-ignore lint: reason
						value = JSON.parse(value as string);
					} catch {
						throw new UnprocessableEntityException();
					}

					if (compiler) {
						if (!compiler.Check(value))
							throw new UnprocessableEntityException();

						return compiler.Decode(value);
					}

					if (!Value.Check(schema, value))
						throw new UnprocessableEntityException();

					return Value.Decode(schema, value);
				}

				return value;
			})
			.Encode((value) => {
				if (typeof value === 'string')
					try {
						// biome-ignore lint: reason
						value = JSON.parse(value as string);
					} catch {
						throw new UnprocessableEntityException();
					}

				if (!Value.Check(schema, value))
					throw new UnprocessableEntityException();

				return JSON.stringify(value);
			}) as unknown as TObject<T>;
	},
	ArrayString: <T extends TSchema>(
		children: T = {} as T,
		options?: ArrayOptions,
	) => {
		const schema = t.Array(children, options);
		const defaultValue = JSON.stringify(Value.Create(schema));

		let compiler: TypeCheck<TArray<T>>;
		try {
			compiler = TypeCompiler.Compile(schema);
		} catch {
			// Nothing
		}

		return t
			.Transform(
				t.Union([
					t.String({
						format: 'ArrayString',
					}),
					schema,
				]),
			)
			.Decode((value) => {
				if (typeof value === 'string') {
					if (value.charCodeAt(0) !== 91)
						throw new UnprocessableEntityException();

					try {
						// biome-ignore lint: reason
						value = JSON.parse(value as string);
					} catch {
						throw new UnprocessableEntityException();
					}

					if (compiler) {
						if (!compiler.Check(value))
							throw new UnprocessableEntityException();

						return compiler.Decode(value);
					}

					if (!Value.Check(schema, value))
						throw new UnprocessableEntityException();

					return Value.Decode(schema, value);
				}

				return value;
			})
			.Encode((value) => {
				if (typeof value === 'string')
					try {
						// biome-ignore lint: reason
						value = JSON.parse(value as string);
					} catch {
						throw new UnprocessableEntityException();
					}

				if (!Value.Check(schema, value))
					throw new UnprocessableEntityException();

				return JSON.stringify(value);
			}) as unknown as TArray<T>;
	},
	Nullable: <T extends TSchema>(schema: T, options?: SchemaOptions) =>
		t.Union([schema, t.Null()], options),
	/**
	 * Allow Optional, Nullable and Undefined
	 */
	MaybeEmpty: <T extends TSchema>(schema: T, options?: SchemaOptions) =>
		t.Union([schema, t.Null(), t.Undefined()], options),
	// based on https://github.com/elysiajs/elysia/issues/512#issuecomment-1980134955
	UnionEnum: <const T extends TEnumValue[] | Readonly<TEnumValue[]>>(
		values: T,
		options: SchemaOptions = {},
	) => {
		const type = values.every((value) => typeof value === 'string')
			? { type: 'string' }
			: values.every((value) => typeof value === 'number')
				? { type: 'number' }
				: values.every((value) => value === null)
					? { type: 'null' }
					: {};

		if (values.some((x) => typeof x === 'object' && x !== null))
			throw new Error('This type does not support objects or arrays');

		return {
			...options,
			[Kind]: 'UnionEnum',
			...type,
			enum: values,
		} as unknown as TUnionEnum<T>;
	},
} as const;

declare module '@sinclair/typebox' {
	interface JavaScriptTypeBuilder {
		BooleanString: typeof ElysiaType.BooleanString;
		ObjectString: typeof ElysiaType.ObjectString;
		ArrayString: typeof ElysiaType.ArrayString;
		Numeric: typeof ElysiaType.Numeric;
		Integer: typeof ElysiaType.Integer;
		Nullable: typeof ElysiaType.Nullable;
		MaybeEmpty: typeof ElysiaType.MaybeEmpty;
		UnionEnum: typeof ElysiaType.UnionEnum;
		Reference: typeof ElysiaType.Reference;
	}

	interface SchemaOptions {
		error?:
			| string
			| boolean
			| number
			// biome-ignore lint: reason
			| Object
			| ((validation: {
					errors: ValueError[];
					type: string;
					// biome-ignore lint: reason
					validator: TypeCheck<any>;
					value: unknown;
					// biome-ignore lint: reason
			  }) => string | boolean | number | Object | void);
	}
}

t.BigInt = ElysiaType.BigInt;
t.BooleanString = ElysiaType.BooleanString;
t.ObjectString = ElysiaType.ObjectString;
t.ArrayString = ElysiaType.ArrayString;

t.Numeric = ElysiaType.Numeric;
t.Integer = ElysiaType.Integer;

t.Nullable = (schema) => ElysiaType.Nullable(schema);
t.MaybeEmpty = ElysiaType.MaybeEmpty;

t.Date = ElysiaType.Date;

t.UnionEnum = ElysiaType.UnionEnum;

t.Reference = ElysiaType.Reference;

export { t };

export const idType = (options?: NumberOptions) =>
	t.Number({
		title: 'Уникальный идентификатор',
		description: 'Уникальный идентификатор',
		minimum: 1,
		examples: [1, 2, 3],
		...options,
	});

export const idParam = (options?: {
	name?: string;
}) => ({
	name: options?.name ?? 'id',
	type: 'param' as const,
	schema: idType(),
});

export const baseEntityProperties = {
	id: idType({ readOnly: true }),
	createdAt: t.Date({
		description: 'Дата создания',
		readOnly: true,
		type: 'string',
		format: 'date-time',
	}),
	updatedAt: t.Date({
		description: 'Дата последнего обновления',
		readOnly: true,
		type: 'string',
		format: 'date-time',
	}),
};

export const BaseEntity = TypeBox(BaseSchema);

export const OptionsItemDto = TypeBox(OptionsItemSchema);

export const CreateSortableDto = t.Object({
	order: t.Optional(
		t.Number({
			// default: 0,
			description: 'Сортировка',
		}),
	),
});

export const TypeRef = <T extends TSchema>(schema: T) =>
	Type.Unsafe<Static<T>>(Type.Ref(schema.$id as string));
