import { defineConfig } from 'vitest/config';

// As páginas declaradas em NgModules referenciam as diretivas do Ionic no
// próprio arquivo (compilação AOT). O Node não resolve `@ionic/core/loader`
// como pacote externo, então o Vitest precisa processar esses pacotes.
export default defineConfig({
  test: {
    server: {
      deps: {
        inline: [/@ionic\//, /ionicons/, /@stencil\//],
      },
    },
  },
});
