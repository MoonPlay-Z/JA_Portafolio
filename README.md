# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Idiomas / Languages

El portafolio está disponible en español y en inglés, cada uno con sus propias URLs:

- `/es` … — español (por defecto; `/` redirige aquí)
- `/en` … — English

El selector **ES / EN** de la cabecera conserva la página actual al cambiar de idioma. Todas las páginas incluyen `canonical` y `hreflang` para ambos idiomas, y el sitemap lista las dos versiones.

Where to edit copy:

- `src/data/portfolio.ts` (Spanish source of truth) + `src/data/portfolio.en.ts` (English copy)
- `src/data/blog.ts` + `src/data/blog.en.ts`
- `src/i18n/translations.ts` (interface strings, form labels, SEO descriptions)

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
