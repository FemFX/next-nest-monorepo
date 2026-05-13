import { describe, expect, it } from 'vitest';

import { numberToWord } from './number-to-word';

describe('NumberToWord', () => {
	it('zero', () => {
		expect(numberToWord(0)).toBe('ноль');
		expect(numberToWord(0.0)).toBe('ноль');
	});

	it('numbers', () => {
		expect(numberToWord(12)).toBe('двенадцать');
		expect(numberToWord(52)).toBe('пятьдесят два');
		expect(numberToWord(100)).toBe('сто');
		expect(numberToWord(112)).toBe('сто двенадцать');
		expect(numberToWord(152)).toBe('сто пятьдесят два');
		expect(numberToWord(512)).toBe('пятьсот двенадцать');
		expect(numberToWord(552)).toBe('пятьсот пятьдесят два');
		expect(numberToWord(999)).toBe('девятьсот девяносто девять');
	});

	it('thousands', () => {
		expect(numberToWord(1000)).toBe('одна тысяча');
		expect(numberToWord(2000)).toBe('две тысячи');
		expect(numberToWord(5000)).toBe('пять тысяч');
		expect(numberToWord(1052)).toBe('одна тысяча пятьдесят два');
		expect(numberToWord(52151)).toBe('пятьдесят две тысячи сто пятьдесят один');
		expect(numberToWord(341000)).toBe('триста сорок одна тысяча');
		expect(numberToWord(123456)).toBe(
			'сто двадцать три тысячи четыреста пятьдесят шесть',
		);
		expect(numberToWord(999001)).toBe('девятьсот девяносто девять тысяч один');
	});

	it('millions', () => {
		expect(numberToWord(1000000)).toBe('один миллион');
		expect(numberToWord(2000000)).toBe('два миллиона');
		expect(numberToWord(5000000)).toBe('пять миллионов');
		expect(numberToWord(1000001)).toBe('один миллион один');
		expect(numberToWord(1001000)).toBe('один миллион одна тысяча');
		expect(numberToWord(1001001)).toBe('один миллион одна тысяча один');
		expect(numberToWord(12000000)).toBe('двенадцать миллионов');
		expect(numberToWord(52000000)).toBe('пятьдесят два миллиона');
		expect(numberToWord(52000122)).toBe(
			'пятьдесят два миллиона сто двадцать два',
		);
		expect(numberToWord(123456789)).toBe(
			'сто двадцать три миллиона четыреста пятьдесят шесть тысяч семьсот восемьдесят девять',
		);
	});

	it('billions', () => {
		expect(numberToWord(1000000000)).toBe('один миллиард');
		expect(numberToWord(2000000000)).toBe('два миллиарда');
		expect(numberToWord(5000000000)).toBe('пять миллиардов');
		expect(numberToWord(1000000001)).toBe('один миллиард один');
		expect(numberToWord(1000000100)).toBe('один миллиард сто');
		expect(numberToWord(1000001000)).toBe('один миллиард одна тысяча');
		expect(numberToWord(1001000000)).toBe('один миллиард один миллион');
		expect(numberToWord(1000001001)).toBe('один миллиард одна тысяча один');
		expect(numberToWord(1001001001)).toBe(
			'один миллиард один миллион одна тысяча один',
		);
		expect(numberToWord(999999999999)).toBe(
			'девятьсот девяносто девять миллиардов девятьсот девяносто девять миллионов девятьсот девяносто девять тысяч девятьсот девяносто девять',
		);
	});

	it('single digits', () => {
		expect(numberToWord(0)).toBe('ноль');
		expect(numberToWord(1)).toBe('один');
		expect(numberToWord(5)).toBe('пять');
		expect(numberToWord(9)).toBe('девять');
	});

	it('tens', () => {
		expect(numberToWord(10)).toBe('десять');
		expect(numberToWord(20)).toBe('двадцать');
		expect(numberToWord(30)).toBe('тридцать');
		expect(numberToWord(40)).toBe('сорок');
		expect(numberToWord(90)).toBe('девяносто');
	});

	it('hundreds', () => {
		expect(numberToWord(100)).toBe('сто');
		expect(numberToWord(200)).toBe('двести');
		expect(numberToWord(500)).toBe('пятьсот');
		expect(numberToWord(900)).toBe('девятьсот');
	});

	it('thousands and millions', () => {
		expect(numberToWord(1000)).toBe('одна тысяча');
		expect(numberToWord(2000)).toBe('две тысячи');
		expect(numberToWord(5000000)).toBe('пять миллионов');
		expect(numberToWord(10000000)).toBe('десять миллионов');
		expect(numberToWord(999000000)).toBe(
			'девятьсот девяносто девять миллионов',
		);
	});

	it('billions and beyond', () => {
		expect(numberToWord(1000000000)).toBe('один миллиард');
		expect(numberToWord(5000000000)).toBe('пять миллиардов');
	});
});
