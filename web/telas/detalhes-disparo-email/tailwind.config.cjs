// Config do Tailwind da tela (era o tailwind.config do cdn.tailwindcss.com).
const config = {
    theme: {
        extend: {
            fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
            colors: {
                brand: { 50: '#ecfdf5', 100: '#d1fae5', 500: 'rgba(__HUB_COR_RGB__, <alpha-value>)', 600: 'color-mix(in srgb, #__HUB_COR__ 82%, #000000)', 700: '#047857' },
                wa: { light: '#dcf8c6', dark: '#075e54' },
                surface: '#fbfcfd'
            },
            boxShadow: { 'soft': '0 8px 32px rgba(0, 0, 0, 0.03)' }
        }
    }
};

module.exports = {
    content: [`${__dirname}/**/*.{vue,js,html}`],
    ...config,
};
