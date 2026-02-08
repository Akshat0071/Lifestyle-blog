/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#6B7F6A',
                    light: '#8A9B89',
                    dark: '#4F5F4E',
                },
                background: '#FFFFFF',
                surface: {
                    DEFAULT: '#F5F5F5',
                    light: '#FAFAFA',
                },
                text: {
                    primary: '#3A3A3A',
                    secondary: '#8A8A8A',
                    tertiary: '#999999',
                    light: '#B0B0B0',
                },
                border: {
                    DEFAULT: '#E0E0E0',
                    light: '#ECECEC',
                },
            },
            fontFamily: {
                primary: ['Open Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
                heading: ['Playfair Display', 'Georgia', 'serif'],
            },
            fontSize: {
                xs: '0.75rem',
                sm: '0.875rem',
                base: '1rem',
                lg: '1.125rem',
                xl: '1.25rem',
                '2xl': '1.5rem',
                '3xl': '1.875rem',
                '4xl': '2.25rem',
                '5xl': '3rem',
                '6xl': '3.75rem',
            },
            spacing: {
                xs: '0.25rem',
                sm: '0.5rem',
                md: '1rem',
                lg: '1.5rem',
                xl: '2rem',
                '2xl': '3rem',
                '3xl': '4rem',
                '4xl': '5rem',
                '5xl': '6rem',
                '6xl': '8rem',
            },
            maxWidth: {
                container: '1400px',
            },
            boxShadow: {
                sm: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
                md: '0 2px 4px 0 rgba(0, 0, 0, 0.05)',
                lg: '0 4px 8px 0 rgba(0, 0, 0, 0.08)',
            },
            borderRadius: {
                none: '0',
                sm: '2px',
                md: '4px',
            },
            transitionDuration: {
                fast: '150ms',
                base: '250ms',
                slow: '350ms',
            },
            zIndex: {
                dropdown: '1000',
                sticky: '1020',
                fixed: '1030',
                'modal-backdrop': '1040',
                modal: '1050',
                popover: '1060',
                tooltip: '1070',
            },
        },
    },
    plugins: [],
}
