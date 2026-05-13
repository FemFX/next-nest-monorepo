import { describe, expect, it } from 'vitest';
import { diff } from './diff';
import type { Difference } from './types';

describe('diff', () => {
	it('should return no differences for identical simple objects', () => {
		// Arrange
		const obj = { a: 1, b: 2 };
		const newObj = { a: 1, b: 2 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual([]);
	});

	it('should detect a CREATE difference when a new key is added', () => {
		// Arrange
		const obj = { a: 1 };
		const newObj = { a: 1, b: 2 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['b'],
				value: 2,
			},
		]);
	});

	it('should detect a REMOVE difference when a key is removed', () => {
		// Arrange
		const obj = { a: 1, b: 2 };
		const newObj = { a: 1 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['b'],
				oldValue: 2,
			},
		]);
	});

	it('should detect a CHANGE difference when a value is changed', () => {
		// Arrange
		const obj = { a: 1, b: 2 };
		const newObj = { a: 1, b: 3 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['b'],
				oldValue: 2,
				value: 3,
			},
		]);
	});

	it('should handle nested objects and detect changes within them', () => {
		// Arrange
		const obj = { user: { name: 'John', age: 30 } };
		const newObj = { user: { name: 'Jane', age: 31 } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['user', 'name'],
				oldValue: 'John',
				value: 'Jane',
			},
			{
				type: 'CHANGE',
				path: ['user', 'age'],
				oldValue: 30,
				value: 31,
			},
		]);
	});

	it('should handle arrays and detect differences', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2, 4] };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['items', 2],
				oldValue: 3,
				value: 4,
			},
		]);
	});

	it('should handle adding elements to arrays', () => {
		// Arrange
		const obj = { items: [1, 2] };
		const newObj = { items: [1, 2, 3] };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['items', 2],
				value: 3,
			},
		]);
	});

	it('should handle removing elements from arrays', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2] };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['items', 2],
				oldValue: 3,
			},
		]);
	});

	it('should handle change from primitive to object', () => {
		// Arrange
		const obj = { data: 1 };
		const newObj = { data: { value: 1 } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['data'],
				oldValue: 1,
				value: { value: 1 },
			},
		]);
	});

	it('should handle change from object to primitive', () => {
		// Arrange
		const obj = { data: { value: 1 } };
		const newObj = { data: 1 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['data'],
				oldValue: { value: 1 },
				value: 1,
			},
		]);
	});

	it('should handle circular references gracefully', () => {
		// Arrange
		// biome-ignore lint: reason
		const obj: any = {};
		obj.self = obj;

		// biome-ignore lint: reason
		const newObj: any = {};
		newObj.self = newObj;

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual([]);
	});

	it('should detect changes in dates', () => {
		// Arrange
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2021-01-01') };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Since Date is in richTypes, it should not be recursively compared.
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['date'],
				oldValue: new Date('2020-01-01'),
				value: new Date('2021-01-01'),
			},
		]);
	});

	it('should detect changes in regular expressions', () => {
		// Arrange
		const obj = { pattern: /abc/ };
		const newObj = { pattern: /def/ };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['pattern'],
				oldValue: /abc/,
				value: /def/,
			},
		]);
	});

	it('should handle NaN values correctly', () => {
		// Arrange
		const obj = { value: Number.NaN };
		const newObj = { value: Number.NaN };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// NaN is considered equal to NaN in this diff implementation.
		expect(differences).toEqual([]);
	});

	it('should detect change from NaN to a number', () => {
		// Arrange
		const obj = { value: Number.NaN };
		const newObj = { value: 42 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: Number.NaN,
				value: 42,
			},
		]);
	});

	it('should detect change from number to NaN', () => {
		// Arrange
		const obj = { value: 42 };
		const newObj = { value: Number.NaN };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: 42,
				value: Number.NaN,
			},
		]);
	});

	it('should handle functions by reference', () => {
		// Arrange
		const func1 = () => 1;
		const func2 = () => 2;
		const obj = { func: func1 };
		const newObj = { func: func2 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['func'],
				oldValue: func1,
				value: func2,
			},
		]);
	});

	it('should detect additions in nested arrays', () => {
		// Arrange
		const obj = {
			data: [
				[1, 2],
				[3, 4],
			],
		};
		const newObj = {
			data: [
				[1, 2],
				[3, 4, 5],
			],
		};

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['data', 1, 2],
				value: 5,
			},
		]);
	});

	it('should detect removals in nested arrays', () => {
		// Arrange
		const obj = {
			data: [
				[1, 2],
				[3, 4],
			],
		};
		const newObj = { data: [[1, 2], [3]] };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['data', 1, 1],
				oldValue: 4,
			},
		]);
	});

	it('should handle changes in deeply nested objects', () => {
		// Arrange
		const obj = { a: { b: { c: { d: 1 } } } };
		const newObj = { a: { b: { c: { d: 2 } } } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['a', 'b', 'c', 'd'],
				oldValue: 1,
				value: 2,
			},
		]);
	});

	it('should handle adding a property to an object', () => {
		// Arrange
		const obj = { a: {} };
		const newObj = { a: { b: 1 } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['a', 'b'],
				value: 1,
			},
		]);
	});

	it('should handle removing a property from an object', () => {
		// Arrange
		const obj = { a: { b: 1 } };
		const newObj = { a: {} };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['a', 'b'],
				oldValue: 1,
			},
		]);
	});

	it('should detect changes in property types', () => {
		// Arrange
		const obj = { value: '42' };
		const newObj = { value: 42 };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Since '42' !== 42, it should be a CHANGE.
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: '42',
				value: 42,
			},
		]);
	});

	it('should not consider compatible objects with different prototypes as equal', () => {
		// Arrange
		const obj = { value: new String('test') };
		const newObj = { value: 'test' };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Since String object and string literal have different prototypes, they are not considered equal.
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: new String('test'),
				value: 'test',
			},
		]);
	});

	it('should handle rich types correctly (Date)', () => {
		// Arrange
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2020-01-01') };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Even though the dates have the same value, they are not deeply compared due to richTypes.
		expect(differences).toEqual([]);
	});

	it('should handle rich types correctly (RegExp)', () => {
		// Arrange
		const obj = { regex: /test/ };
		const newObj = { regex: /test/ };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Since RegExp is in richTypes, and the patterns are the same, no difference is detected.
		expect(differences).toEqual([]);
	});

	it('should detect differences in Map objects', () => {
		// Arrange
		const obj = { map: new Map([['key1', 'value1']]) };
		const newObj = { map: new Map([['key1', 'value2']]) };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Map is not in richTypes, so they are compared by reference.
		expect(differences).toEqual<Difference[]>([
			{
				oldValue: 'value1',
				path: ['map', 0, 1],
				type: 'CHANGE',
				value: 'value2',
			},
		]);
	});

	it('should detect differences in Set objects', () => {
		// Arrange
		const obj = { set: new Set([1, 2, 3]) };
		const newObj = { set: new Set([1, 2, 4]) };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		// Set is not in richTypes, so they are compared by reference.
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['set', 2],
				oldValue: 3,
				value: 4,
			},
		]);
	});

	it('should not fail on comparing undefined values', () => {
		// Arrange
		const obj = { value: undefined };
		const newObj = { value: undefined };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual([]);
	});

	it('should detect change from undefined to defined value', () => {
		// Arrange
		const obj = { value: undefined };
		const newObj = { value: 'defined' };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: undefined,
				value: 'defined',
			},
		]);
	});

	it('should detect change from defined value to undefined', () => {
		// Arrange
		const obj = { value: 'defined' };
		const newObj = { value: undefined };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: 'defined',
				value: undefined,
			},
		]);
	});

	it('should handle empty objects correctly', () => {
		// Arrange
		const obj = {};
		const newObj = {};

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual([]);
	});

	it('should handle empty arrays correctly', () => {
		// Arrange
		// biome-ignore lint: reason
		const obj: any[] = [];
		// biome-ignore lint: reason
		const newObj: any[] = [];

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual([]);
	});

	it('should detect differences between null and undefined', () => {
		// Arrange
		const obj = { value: null };
		const newObj = { value: undefined };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: null,
				value: undefined,
			},
		]);
	});

	it('should detect adding properties to nested objects', () => {
		// Arrange
		const obj = { a: { b: {} } };
		const newObj = { a: { b: { c: 1 } } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['a', 'b', 'c'],
				value: 1,
			},
		]);
	});

	it('should detect removing properties from nested objects', () => {
		// Arrange
		const obj = { a: { b: { c: 1 } } };
		const newObj = { a: { b: {} } };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['a', 'b', 'c'],
				oldValue: 1,
			},
		]);
	});

	it('should detect multiple differences at different levels', () => {
		// Arrange
		const obj = { a: 1, b: { c: 2 }, d: [1, 2, 3] };
		const newObj = { a: 2, b: { c: 3 }, d: [1, 2, 4] };

		// Act
		const differences = diff(obj, newObj);

		// Assert
		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['a'],
				oldValue: 1,
				value: 2,
			},
			{
				type: 'CHANGE',
				path: ['b', 'c'],
				oldValue: 2,
				value: 3,
			},
			{
				type: 'CHANGE',
				path: ['d', 2],
				oldValue: 3,
				value: 4,
			},
		]);
	});

	it('should handle arrays and detect changes within them', () => {
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2, 4] };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['items', 2],
				oldValue: 3,
				value: 4,
			},
		]);
	});

	it('should handle addition of new elements in arrays', () => {
		const obj = { items: [1, 2] };
		const newObj = { items: [1, 2, 3] };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['items', 2],
				value: 3,
			},
		]);
	});

	it('should handle removal of elements in arrays', () => {
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2] };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['items', 2],
				oldValue: 3,
			},
		]);
	});

	it('should handle changes from undefined to a value', () => {
		const obj = { value: undefined };
		const newObj = { value: 'defined' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: undefined,
				value: 'defined',
			},
		]);
	});

	it('should handle changes from a value to undefined', () => {
		const obj = { value: 'defined' };
		const newObj = { value: undefined };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: 'defined',
				value: undefined,
			},
		]);
	});

	it('should detect no differences when comparing empty objects', () => {
		const obj = {};
		const newObj = {};

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should detect CREATE differences for nested new properties', () => {
		const obj = { user: { name: 'John' } };
		const newObj = { user: { name: 'John', age: 30 } };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['user', 'age'],
				value: 30,
			},
		]);
	});

	it('should not consider NaN values as different', () => {
		const obj = { value: Number.NaN };
		const newObj = { value: Number.NaN };

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should handle changes in date objects', () => {
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2021-01-01') };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['date'],
				oldValue: new Date('2020-01-01'),
				value: new Date('2021-01-01'),
			},
		]);
	});

	it('should handle changes in regular expressions', () => {
		const obj = { regex: /abc/ };
		const newObj = { regex: /def/ };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['regex'],
				oldValue: /abc/,
				value: /def/,
			},
		]);
	});

	it('should handle rich types defined in richTypes', () => {
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2020-01-01') };

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should detect differences in functions', () => {
		const obj = {
			func: () => 1,
		};
		const newObj = {
			func: () => 2,
		};

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['func'],
				oldValue: obj.func,
				value: newObj.func,
			},
		]);
	});

	it('should handle changes in boolean values', () => {
		const obj = { isActive: true };
		const newObj = { isActive: false };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['isActive'],
				oldValue: true,
				value: false,
			},
		]);
	});

	it('should handle addition of properties in nested arrays', () => {
		const obj = { items: [{ id: 1 }] };
		const newObj = { items: [{ id: 1, value: 'new' }] };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CREATE',
				path: ['items', 0, 'value'],
				value: 'new',
			},
		]);
	});

	it('should handle removal of properties in nested arrays', () => {
		const obj = { items: [{ id: 1, value: 'old' }] };
		const newObj = { items: [{ id: 1 }] };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['items', 0, 'value'],
				oldValue: 'old',
			},
		]);
	});

	it('should handle XSS attack vectors in values', () => {
		const obj = { comment: 'Hello' };
		const newObj = { comment: '<script>alert("XSS")</script>' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['comment'],
				oldValue: 'Hello',
				value: '<script>alert("XSS")</script>',
			},
		]);

		// Ensure that the diff function correctly identifies changes without executing any scripts.
		// @ts-ignore
		expect(differences[0].value).toContain('<script>alert("XSS")</script>');
	});

	it('should handle XSS attack vectors in keys', () => {
		const obj = { safeKey: 'value' };
		const newObj = { '<script>alert("XSS")</script>': 'value' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'REMOVE',
				path: ['safeKey'],
				oldValue: 'value',
			},
			{
				type: 'CREATE',
				path: ['<script>alert("XSS")</script>'],
				value: 'value',
			},
		]);

		// Ensure that the keys are handled as strings and do not cause any script execution.
		expect(differences[1].path[0]).toContain('<script>alert("XSS")</script>');
	});

	it('should handle objects with special characters in keys', () => {
		const obj = { 'key with spaces': 1 };
		const newObj = { 'key with spaces': 2 };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['key with spaces'],
				oldValue: 1,
				value: 2,
			},
		]);
	});

	it('should handle objects with emoji in keys', () => {
		const obj = { '😀': 'happy' };
		const newObj = { '😀': 'very happy' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['😀'],
				oldValue: 'happy',
				value: 'very happy',
			},
		]);
	});

	it('should handle objects with null values', () => {
		const obj = { value: null };
		const newObj = { value: 'not null' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: null,
				value: 'not null',
			},
		]);
	});

	it('should handle changes from numbers to strings', () => {
		const obj = { value: 42 };
		const newObj = { value: '42' };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['value'],
				oldValue: 42,
				value: '42',
			},
		]);
	});

	it('should handle changes in deeply nested structures', () => {
		const obj = { a: { b: { c: { d: 1 } } } };
		const newObj = { a: { b: { c: { d: 2 } } } };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['a', 'b', 'c', 'd'],
				oldValue: 1,
				value: 2,
			},
		]);
	});

	it('should not produce differences for functions in richTypes', () => {
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2020-01-01') };

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should handle BigInt values correctly', () => {
		const obj = { big: BigInt(9007199254740991) };
		const newObj = { big: BigInt(9007199254740992) };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['big'],
				oldValue: BigInt(9007199254740991),
				value: BigInt(9007199254740992),
			},
		]);
	});

	it('should handle Symbol values correctly', () => {
		const sym1 = Symbol('sym');
		const sym2 = Symbol('sym');
		const obj = { sym: sym1 };
		const newObj = { sym: sym2 };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['sym'],
				oldValue: sym1,
				value: sym2,
			},
		]);
	});

	it('should handle empty strings vs. null', () => {
		const obj = { text: '' };
		const newObj = { text: null };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['text'],
				oldValue: '',
				value: null,
			},
		]);
	});

	it('should handle special numeric values (Infinity)', () => {
		const obj = { num: Number.POSITIVE_INFINITY };
		const newObj = { num: Number.NEGATIVE_INFINITY };

		const differences = diff(obj, newObj);

		expect(differences).toEqual<Difference[]>([
			{
				type: 'CHANGE',
				path: ['num'],
				oldValue: Number.POSITIVE_INFINITY,
				value: Number.NEGATIVE_INFINITY,
			},
		]);
	});

	it('should correctly process objects with the same properties but different prototypes', () => {
		const obj = Object.create({ a: 1 });
		const newObj = { a: 1 };

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should not throw an error when encountering deeply recursive structures', () => {
		// biome-ignore lint: reason
		const obj: any = {};
		obj.self = obj;

		// biome-ignore lint: reason
		const newObj: any = {};
		newObj.self = newObj;

		const differences = diff(obj, newObj);

		expect(differences).toEqual([]);
	});

	it('should handle objects with getter properties', () => {
		const obj = {
			get value() {
				return 'old';
			},
		};
		const newObj = {
			get value() {
				return 'new';
			},
		};

		const differences = diff(obj, newObj);

		expect(differences).toHaveLength(1);
		expect(differences[0]).toMatchObject({
			type: 'CHANGE',
			path: ['value'],
			oldValue: 'old',
			value: 'new',
		});
	});
});
