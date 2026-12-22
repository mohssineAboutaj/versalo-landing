import * as z from 'zod/mini';

export const signupSchema = z.object({
	name: z.string().check(z.trim(), z.minLength(1, 'Enter your name.')),
	email: z.string().check(
		z.trim(),
		// Stop here when the field is empty, so only one message shows.
		z.minLength(1, { error: 'Enter your email.', abort: true }),
		z.email('Enter a valid email, like name@example.com.'),
	),
});

export type SignupField = keyof z.infer<typeof signupSchema>;
export type SignupErrors = Partial<Record<SignupField, string>>;

export type SignupResult =
	| { success: true; data: z.infer<typeof signupSchema> }
	| { success: false; errors: SignupErrors };

/** Checks the form values and returns one message per invalid field. */
export function validateSignup(values: unknown): SignupResult {
	const result = signupSchema.safeParse(values);
	if (result.success) return { success: true, data: result.data };

	const { fieldErrors } = z.flattenError(result.error);
	return {
		success: false,
		errors: { name: fieldErrors.name?.[0], email: fieldErrors.email?.[0] },
	};
}
