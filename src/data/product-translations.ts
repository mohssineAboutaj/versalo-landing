export interface ProductTranslation {
	code: string;
	language: string;
	dir: 'ltr' | 'rtl';
	title: string;
	addToCart: string;
}

export const productTranslations: ProductTranslation[] = [
	{ code: 'en', language: 'English', dir: 'ltr', title: 'Ceramic mug', addToCart: 'Add to cart' },
	{ code: 'fr', language: 'French', dir: 'ltr', title: 'Tasse en céramique', addToCart: 'Ajouter au panier' },
	{ code: 'ar', language: 'Arabic', dir: 'rtl', title: 'كوب من السيراميك', addToCart: 'أضف إلى السلة' },
	{ code: 'es', language: 'Spanish', dir: 'ltr', title: 'Taza de cerámica', addToCart: 'Añadir al carrito' },
	{ code: 'de', language: 'German', dir: 'ltr', title: 'Keramiktasse', addToCart: 'In den Warenkorb' },
	{ code: 'ja', language: 'Japanese', dir: 'ltr', title: '陶器のマグカップ', addToCart: 'カートに入れる' },
];
