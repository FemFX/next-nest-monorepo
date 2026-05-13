import { describe, expect, it } from 'vitest';
import { aggregateChanges } from './aggregate-changes';

describe('aggregateChanges', () => {
	it('should handle CREATE differences', () => {
		// Arrange
		const obj = {};
		const newObj = { name: 'John' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>John</added>',
				field: {
					id: 'name',
					display: 'name',
				},
			},
		]);
	});

	it('should handle REMOVE differences', () => {
		// Arrange
		const obj = { name: 'John' };
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>John</deleted>',
				field: {
					id: 'name',
					display: 'name',
				},
			},
		]);
	});

	it('should handle CHANGE differences for non-string values', () => {
		// Arrange
		const obj = { age: 30 };
		const newObj = { age: 31 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>30</deleted> <added>31</added>',
				field: {
					id: 'age',
					display: 'age',
				},
			},
		]);
	});

	it('should handle CHANGE differences for string values', () => {
		// Arrange
		const obj = { description: 'Hello world' };
		const newObj = { description: 'Hello there' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: 'Hello <deleted>wo</deleted><added>the</added>r<deleted>ld</deleted><added>e</added>',
				field: {
					id: 'description',
					display: 'description',
				},
			},
		]);
	});

	it('should handle nested CREATE differences', () => {
		// Arrange
		const obj = { user: null };
		const newObj = { user: { name: 'John', age: 30 } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>{"name":"John","age":"30"}</added>',
				field: {
					id: 'user',
					display: 'user',
				},
			},
		]);
	});

	it('should handle nested REMOVE differences', () => {
		// Arrange
		const obj = { user: { name: 'John', age: 30 } };
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>{"name":"John","age":"30"}</deleted>',
				field: {
					id: 'user',
					display: 'user',
				},
			},
		]);
	});

	it('should handle nested CHANGE differences', () => {
		// Arrange
		const obj = { user: { name: 'John', age: 30 } };
		const newObj = { user: { name: 'Jane', age: 31 } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: 'J<deleted>oh</deleted><added>a</added>n<added>e</added>',
				field: {
					display: 'name',
					id: 'user.name',
				},
			},
			{
				diff: '<deleted>30</deleted> <added>31</added>',
				field: {
					display: 'age',
					id: 'user.age',
				},
			},
		]);
	});

	it('should handle array CREATE differences', () => {
		// Arrange
		const obj = {};
		const newObj = { items: [1, 2, 3] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>1, 2, 3</added>',
				field: {
					id: 'items',
					display: 'items',
				},
			},
		]);
	});

	it('should handle array REMOVE differences', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>1, 2, 3</deleted>',
				field: {
					id: 'items',
					display: 'items',
				},
			},
		]);
	});

	it('should handle array CHANGE differences', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2, 4] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>3</deleted> <added>4</added>',
				field: {
					display: '2',
					id: 'items.2',
				},
			},
		]);
	});

	it('should handle CHANGE differences with null values', () => {
		// Arrange
		const obj = { value: null };
		const newObj = { value: 42 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>42</added>',
				field: {
					id: 'value',
					display: 'value',
				},
			},
		]);
	});

	it('should handle CHANGE differences to null values', () => {
		// Arrange
		const obj = { value: 42 };
		const newObj = { value: null };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>42</deleted>',
				field: {
					id: 'value',
					display: 'value',
				},
			},
		]);
	});

	it('should handle CHANGE differences with undefined values', () => {
		// Arrange
		const obj = { value: undefined };
		const newObj = { value: 42 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>42</added>',
				field: {
					id: 'value',
					display: 'value',
				},
			},
		]);
	});

	it('should handle no differences', () => {
		// Arrange
		const obj = { name: 'John' };
		const newObj = { name: 'John' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([]);
	});

	it('should handle multiple CREATE differences', () => {
		// Arrange
		const obj = {};
		const newObj = { name: 'John', age: 30 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>John</added>',
				field: {
					id: 'name',
					display: 'name',
				},
			},
			{
				diff: '<added>30</added>',
				field: {
					id: 'age',
					display: 'age',
				},
			},
		]);
	});

	it('should handle multiple REMOVE differences', () => {
		// Arrange
		const obj = { name: 'John', age: 30 };
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>John</deleted>',
				field: {
					id: 'name',
					display: 'name',
				},
			},
			{
				diff: '<deleted>30</deleted>',
				field: {
					id: 'age',
					display: 'age',
				},
			},
		]);
	});

	it('should handle multiple CHANGE differences', () => {
		// Arrange
		const obj = { name: 'John', age: 30 };
		const newObj = { name: 'Jane', age: 31 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: 'J<deleted>oh</deleted><added>a</added>n<added>e</added>',
				field: {
					id: 'name',
					display: 'name',
				},
			},
			{
				diff: '<deleted>30</deleted> <added>31</added>',
				field: {
					id: 'age',
					display: 'age',
				},
			},
		]);
	});

	it('should handle arrays with added elements', () => {
		// Arrange
		const obj = { items: [1, 2] };
		const newObj = { items: [1, 2, 3] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>3</added>',
				field: {
					id: 'items.2',
					display: '2',
				},
			},
		]);
	});

	it('should handle arrays with removed elements', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [1, 2] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>3</deleted>',
				field: {
					display: '2',
					id: 'items.2',
				},
			},
		]);
	});

	it('should handle empty objects', () => {
		// Arrange
		const obj = {};
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([]);
	});

	it('should handle empty arrays', () => {
		// Arrange
		const obj = { items: [] };
		const newObj = { items: [] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([]);
	});

	it('should handle change from empty array to populated array', () => {
		// Arrange
		const obj = { items: [] };
		const newObj = { items: [1, 2, 3] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>1</added>',
				field: {
					display: '0',
					id: 'items.0',
				},
			},
			{
				diff: '<added>2</added>',
				field: {
					display: '1',
					id: 'items.1',
				},
			},
			{
				diff: '<added>3</added>',
				field: {
					display: '2',
					id: 'items.2',
				},
			},
		]);
	});

	it('should handle change from populated array to empty array', () => {
		// Arrange
		const obj = { items: [1, 2, 3] };
		const newObj = { items: [] };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>1</deleted>',
				field: {
					display: '0',
					id: 'items.0',
				},
			},
			{
				diff: '<deleted>2</deleted>',
				field: {
					display: '1',
					id: 'items.1',
				},
			},
			{
				diff: '<deleted>3</deleted>',
				field: {
					display: '2',
					id: 'items.2',
				},
			},
		]);
	});

	it('should handle boolean value changes', () => {
		// Arrange
		const obj = { isActive: true };
		const newObj = { isActive: false };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>true</deleted> <added>false</added>',
				field: {
					id: 'isActive',
					display: 'isActive',
				},
			},
		]);
	});

	it('should handle adding a boolean value', () => {
		// Arrange
		const obj = {};
		const newObj = { isActive: true };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>true</added>',
				field: {
					id: 'isActive',
					display: 'isActive',
				},
			},
		]);
	});

	it('should handle removing a boolean value', () => {
		// Arrange
		const obj = { isActive: true };
		const newObj = {};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>true</deleted>',
				field: {
					id: 'isActive',
					display: 'isActive',
				},
			},
		]);
	});

	it('should handle date values', () => {
		// Arrange
		const obj = { date: new Date('2020-01-01') };
		const newObj = { date: new Date('2021-01-01') };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: `<deleted>${obj.date.toISOString()}</deleted> <added>${newObj.date.toISOString()}</added>`,
				field: {
					id: 'date',
					display: 'date',
				},
			},
		]);
	});

	it('should handle function values (should be serialized)', () => {
		// Arrange
		const obj = {
			func: () => 1,
		};
		const newObj = {
			func: () => 2,
		};

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: `<deleted>function() {
        return 1;
      }</deleted> <added>function() {
        return 2;
      }</added>`,
				field: {
					id: 'func',
					display: 'func',
				},
			},
		]);
	});

	it('should handle symbols', () => {
		// Arrange
		const symbol1 = Symbol('sym1');
		const symbol2 = Symbol('sym2');
		const obj = { sym: symbol1 };
		const newObj = { sym: symbol2 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: `<deleted>${symbol1.toString()}</deleted> <added>${symbol2.toString()}</added>`,
				field: {
					id: 'sym',
					display: 'sym',
				},
			},
		]);
	});

	it('should handle BigInt values', () => {
		// Arrange
		const obj = { bigNumber: BigInt(9007199254740991) };
		const newObj = { bigNumber: BigInt(9007199254740911) };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>9007199254740991</deleted> <added>9007199254740911</added>',
				field: {
					id: 'bigNumber',
					display: 'bigNumber',
				},
			},
		]);
	});

	it('should handle changing from number to string', () => {
		// Arrange
		const obj = { value: 42 };
		const newObj = { value: '42' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>42</deleted> <added>42</added>',
				field: {
					id: 'value',
					display: 'value',
				},
			},
		]);
	});

	it('should handle changing from string to number', () => {
		// Arrange
		const obj = { value: '42' };
		const newObj = { value: 42 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>42</deleted> <added>42</added>',
				field: {
					id: 'value',
					display: 'value',
				},
			},
		]);
	});

	it('should handle nested object property changes', () => {
		// Arrange
		const obj = { user: { name: 'John', details: { age: 30 } } };
		const newObj = { user: { name: 'John', details: { age: 31 } } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>30</deleted> <added>31</added>',
				field: {
					id: 'user.details.age',
					display: 'age',
				},
			},
		]);
	});

	it('should handle deep nested property CREATE', () => {
		// Arrange
		const obj = { user: { name: 'John' } };
		const newObj = { user: { name: 'John', details: { age: 30 } } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>{"age":"30"}</added>',
				field: {
					id: 'user.details',
					display: 'details',
				},
			},
		]);
	});

	it('should handle deep nested property REMOVE', () => {
		// Arrange
		const obj = { user: { name: 'John', details: { age: 30 } } };
		const newObj = { user: { name: 'John' } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>{"age":"30"}</deleted>',
				field: {
					id: 'user.details',
					display: 'details',
				},
			},
		]);
	});

	it('should handle changing property from object to primitive', () => {
		// Arrange
		const obj = { data: { value: 42 } };
		const newObj = { data: 42 };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>{"value":"42"}</deleted> <added>42</added>',
				field: {
					id: 'data',
					display: 'data',
				},
			},
		]);
	});

	it('should handle changing property from primitive to object', () => {
		// Arrange
		const obj = { data: 42 };
		const newObj = { data: { value: 42 } };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>42</deleted> <added>{"value":"42"}</added>',
				field: {
					id: 'data',
					display: 'data',
				},
			},
		]);
	});

	it('should handle changing string with special characters', () => {
		// Arrange
		const obj = { text: 'Hello\nWorld!' };
		const newObj = { text: 'Hello\nUniverse!' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: 'Hello\n<deleted>Wo</deleted><added>Unive</added>r<deleted>ld</deleted><added>se</added>!',
				field: {
					id: 'text',
					display: 'text',
				},
			},
		]);
	});

	it('should handle changing empty string to non-empty string', () => {
		// Arrange
		const obj = { text: '' };
		const newObj = { text: 'Hello' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<added>Hello</added>',
				field: {
					id: 'text',
					display: 'text',
				},
			},
		]);
	});

	it('should handle changing non-empty string to empty string', () => {
		// Arrange
		const obj = { text: 'Hello' };
		const newObj = { text: '' };

		// Act
		const events = aggregateChanges(obj, newObj);

		// Assert
		expect(events).toEqual([
			{
				diff: '<deleted>Hello</deleted>',
				field: {
					id: 'text',
					display: 'text',
				},
			},
		]);
	});
});
