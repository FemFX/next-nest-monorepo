import { describe, expect, it } from 'vitest';

import {
	type DeclineWordConfig,
	declineWord,
	declineWrapper,
} from './decline-word';

describe('declineWord', () => {
	const configs: Record<
		'simple' | 'defaultSuffix' | 'russian' | 'mixed',
		DeclineWordConfig
	> = {
		simple: { base: 'apple', one: '', two: 's', five: 's' },
		defaultSuffix: { base: 'box', two: 'es', five: 'es' },
		russian: { base: 'яблок', one: 'о', two: 'а', five: 'ов' },
		mixed: { base: 'ученик', one: '', two: 'а', five: 'ов' },
	};

	it('should return the singular form for count 1', () => {
		expect(declineWord(1, configs.simple)).toBe('apple');
		expect(declineWord(1, configs.defaultSuffix)).toBe('box');
		expect(declineWord(1, configs.russian)).toBe('яблоко');
		expect(declineWord(1, configs.mixed)).toBe('ученик');
	});

	it('should return the plural form for counts 2, 3, 4', () => {
		// biome-ignore lint: reason
		[2, 3, 4].forEach((count) => {
			expect(declineWord(count, configs.simple)).toBe('apples');
			expect(declineWord(count, configs.defaultSuffix)).toBe('boxes');
			expect(declineWord(count, configs.russian)).toBe('яблока');
			expect(declineWord(count, configs.mixed)).toBe('ученика');
		});
	});

	it('should return the plural form for counts ending in 5-9 and 0, and 11-19', () => {
		// biome-ignore lint: reason
		[0, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19].forEach((count) => {
			expect(declineWord(count, configs.simple)).toBe('apples');
			expect(declineWord(count, configs.defaultSuffix)).toBe('boxes');
			expect(declineWord(count, configs.russian)).toBe('яблоков');
			expect(declineWord(count, configs.mixed)).toBe('учеников');
		});
	});

	it('should handle negative counts correctly', () => {
		expect(declineWord(-1, configs.simple)).toBe('apple');
		expect(declineWord(-2, configs.simple)).toBe('apples');
		expect(declineWord(-5, configs.simple)).toBe('apples');
		expect(declineWord(-21, configs.simple)).toBe('apple');
		expect(declineWord(-22, configs.simple)).toBe('apples');
	});

	it('should handle large numbers correctly', () => {
		expect(declineWord(21, configs.simple)).toBe('apple');
		expect(declineWord(22, configs.simple)).toBe('apples');
		expect(declineWord(25, configs.simple)).toBe('apples');
		expect(declineWord(101, configs.simple)).toBe('apple');
		expect(declineWord(102, configs.simple)).toBe('apples');
	});

	it('should handle default pluralization for base with no specified suffixes', () => {
		expect(declineWord(1, configs.defaultSuffix)).toBe('box');
		expect(declineWord(2, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(5, configs.defaultSuffix)).toBe('boxes');
	});

	it('should work with the declineWrapper', () => {
		const declineSimple = declineWrapper(configs.simple);
		expect(declineSimple(1)).toBe('apple');
		expect(declineSimple(2)).toBe('apples');
		expect(declineSimple(5)).toBe('apples');
	});

	it('should return the plural form for counts ending in 11', () => {
		// biome-ignore lint: reason
		[11, 111, 1011].forEach((count) => {
			expect(declineWord(count, configs.simple)).toBe('apples');
			expect(declineWord(count, configs.defaultSuffix)).toBe('boxes');
			expect(declineWord(count, configs.russian)).toBe('яблоков');
			expect(declineWord(count, configs.mixed)).toBe('учеников');
		});
	});

	it('should return the plural form for counts ending in 12, 13', () => {
		// biome-ignore lint: reason
		[12, 13, 1112, 1113].forEach((count) => {
			expect(declineWord(count, configs.simple)).toBe('apples');
			expect(declineWord(count, configs.defaultSuffix)).toBe('boxes');
			expect(declineWord(count, configs.russian)).toBe('яблоков');
			expect(declineWord(count, configs.mixed)).toBe('учеников');
		});
	});

	it('should handle boundary cases correctly', () => {
		expect(declineWord(10, configs.simple)).toBe('apples');
		expect(declineWord(20, configs.simple)).toBe('apples');
		expect(declineWord(21, configs.simple)).toBe('apple');
		expect(declineWord(100, configs.simple)).toBe('apples');
		expect(declineWord(101, configs.simple)).toBe('apple');
		expect(declineWord(110, configs.simple)).toBe('apples');
		expect(declineWord(120, configs.simple)).toBe('apples');

		expect(declineWord(10, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(20, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(21, configs.defaultSuffix)).toBe('box');
		expect(declineWord(100, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(101, configs.defaultSuffix)).toBe('box');
		expect(declineWord(110, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(120, configs.defaultSuffix)).toBe('boxes');

		expect(declineWord(10, configs.russian)).toBe('яблоков');
		expect(declineWord(20, configs.russian)).toBe('яблоков');
		expect(declineWord(21, configs.russian)).toBe('яблоко');
		expect(declineWord(100, configs.russian)).toBe('яблоков');
		expect(declineWord(101, configs.russian)).toBe('яблоко');
		expect(declineWord(110, configs.russian)).toBe('яблоков');
		expect(declineWord(120, configs.russian)).toBe('яблоков');

		expect(declineWord(10, configs.mixed)).toBe('учеников');
		expect(declineWord(20, configs.mixed)).toBe('учеников');
		expect(declineWord(21, configs.mixed)).toBe('ученик');
		expect(declineWord(100, configs.mixed)).toBe('учеников');
		expect(declineWord(101, configs.mixed)).toBe('ученик');
		expect(declineWord(110, configs.mixed)).toBe('учеников');
		expect(declineWord(120, configs.mixed)).toBe('учеников');
	});

	it('should handle zero count correctly', () => {
		expect(declineWord(0, configs.simple)).toBe('apples');
		expect(declineWord(0, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(0, configs.russian)).toBe('яблоков');
		expect(declineWord(0, configs.mixed)).toBe('учеников');
	});

	it('should handle additional negative counts correctly', () => {
		expect(declineWord(-10, configs.simple)).toBe('apples');
		expect(declineWord(-11, configs.simple)).toBe('apples');
		expect(declineWord(-21, configs.simple)).toBe('apple');
		expect(declineWord(-100, configs.simple)).toBe('apples');

		expect(declineWord(-10, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(-11, configs.defaultSuffix)).toBe('boxes');
		expect(declineWord(-21, configs.defaultSuffix)).toBe('box');
		expect(declineWord(-100, configs.defaultSuffix)).toBe('boxes');

		expect(declineWord(-10, configs.russian)).toBe('яблоков');
		expect(declineWord(-11, configs.russian)).toBe('яблоков');
		expect(declineWord(-21, configs.russian)).toBe('яблоко');
		expect(declineWord(-100, configs.russian)).toBe('яблоков');

		expect(declineWord(-10, configs.mixed)).toBe('учеников');
		expect(declineWord(-11, configs.mixed)).toBe('учеников');
		expect(declineWord(-21, configs.mixed)).toBe('ученик');
		expect(declineWord(-100, configs.mixed)).toBe('учеников');
	});
});
