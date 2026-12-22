import { describe, expect, it } from 'vitest';
import { validateSignup } from '../../src/scripts/signup-schema';

const valid = { name: 'Sara', email: 'sara@example.com' };

const errorsFor = (values: Partial<typeof valid>) => {
	const result = validateSignup({ ...valid, ...values });
	return result.success ? {} : result.errors;
};

describe('validateSignup', () => {
	it('accepts a valid name and email', () => {
		expect(validateSignup(valid)).toEqual({ success: true, data: valid });
	});

	it('removes spaces around the values', () => {
		expect(validateSignup({ name: '  Sara ', email: ' sara@example.com ' })).toEqual({
			success: true,
			data: valid,
		});
	});

	it.each(['', '   '])('rejects the name "%s"', (name) => {
		expect(errorsFor({ name })).toEqual({ name: 'Enter your name.' });
	});

	it.each(['', '   '])('asks for an email when it is "%s"', (email) => {
		expect(errorsFor({ email })).toEqual({ email: 'Enter your email.' });
	});

	it.each(['sara', 'sara.example.com', 'sara@', 'sara@example', '@example.com', 'sara @example.com'])(
		'rejects the email "%s"',
		(email) => {
			expect(errorsFor({ email })).toEqual({ email: 'Enter a valid email, like name@example.com.' });
		},
	);

	it('reports both fields at once', () => {
		expect(errorsFor({ name: '', email: '' })).toEqual({
			name: 'Enter your name.',
			email: 'Enter your email.',
		});
	});
});
