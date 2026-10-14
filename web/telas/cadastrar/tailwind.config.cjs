// Config do Tailwind da tela (era o tailwind.config do cdn.tailwindcss.com).
const config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: 'rgba(__HUB_COR_RGB__, 0.1)',
                    100: 'rgba(__HUB_COR_RGB__, 0.16)',
                    200: 'rgba(__HUB_COR_RGB__, 0.28)',
                    400: '#5ee99a',
                    500: 'rgba(__HUB_COR_RGB__, <alpha-value>)',
                    600: '#1eb85a',
                    700: '#178a45',
                    900: '#0d4d28',
                },
                success: {
                    50: '#f0fdf4',
                    200: '#bbf7d0',
                    500: 'rgba(__HUB_COR_RGB__, <alpha-value>)',
                    600: '#1eb85a',
                    700: 'rgba(__HUB_COR_RGB__, <alpha-value>)',
                    800: '#178a45',
                },
            },
            boxShadow: {
                soft: '0 8px 32px rgba(0, 0, 0, 0.03)',
            }
        }
    }
};

// Classes com a cor da personalização (antes text-[#__HUB_COR__], que o Tailwind só entendia com a
// cor já trocada) usam esta cor: text-hub-cor, bg-hub-cor...
config.theme = config.theme || {};
config.theme.extend = config.theme.extend || {};
config.theme.extend.colors = { ...(config.theme.extend.colors || {}), 'hub-cor': 'rgba(__HUB_COR_RGB__, <alpha-value>)' };

module.exports = {
    content: [`${__dirname}/**/*.{vue,js,html}`],
    ...config,
};
