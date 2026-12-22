import { validateSignup, type SignupField } from './signup-schema';

declare global {
	interface Window {
		dataLayer: Record<string, unknown>[];
	}
}

const fields: SignupField[] = ['name', 'email'];

export function setUpSignupForm(root: HTMLElement) {
	const form = root.querySelector<HTMLFormElement>('form')!;
	const success = root.querySelector<HTMLElement>('[data-success]')!;
	const input = (field: SignupField) => form.elements.namedItem(field) as HTMLInputElement;
	const validate = () => validateSignup(Object.fromEntries(new FormData(form)));

	const showError = (field: SignupField, message = '') => {
		const error = root.querySelector<HTMLElement>(`#signup-${field}-error`)!;
		error.textContent = message;
		error.hidden = !message;
		input(field).setAttribute('aria-invalid', String(Boolean(message)));
	};

	window.dataLayer = window.dataLayer || [];

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const result = validate();

		if (!result.success) {
			fields.forEach((field) => showError(field, result.errors[field]));
			// Screen readers read the field together with its error message.
			input(fields.find((field) => result.errors[field])!).focus();
			return;
		}

		form.hidden = true;
		success.hidden = false;
		success.querySelector('[data-name]')!.textContent = result.data.name;
		success.focus();
		window.dataLayer.push({ event: 'generate_lead', plan: 'starter' });
	});

	// Once a field shows an error, check it again on every change.
	fields.forEach((field) => {
		input(field).addEventListener('input', () => {
			if (input(field).getAttribute('aria-invalid') !== 'true') return;
			const result = validate();
			showError(field, result.success ? '' : result.errors[field]);
		});
	});

	// Links to the form also place the cursor in its first field. The browser's own
	// jump to "#signup" would clear that focus, so the script scrolls instead.
	document.querySelectorAll(`a[href="#${root.id}"]`).forEach((link) => {
		link.addEventListener('click', (event) => {
			event.preventDefault();
			root.scrollIntoView();
			(form.hidden ? success : input('name')).focus({ preventScroll: true });
		});
	});
}
