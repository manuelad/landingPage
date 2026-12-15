/**
 * lazyWithRetry — Reemplazo de React.lazy para rutas con code splitting.
 *
 * Si el import dinámico falla porque el chunk ya no existe en el servidor
 * (build nueva desplegada mientras el usuario tenía el index.html en caché),
 * recarga la página una sola vez para obtener los nombres de chunk actuales.
 *
 * Uso:
 *   const SurveysPage = lazyWithRetry(() =>
 *     import('@/pages/SurveysPage').then((m) => ({ default: m.SurveysPage }))
 *   );
 */

import {lazy,type ComponentType} from 'react';
import {isChunkLoadError,markChunkLoadSuccess,reloadOnceForChunkError} from '@/lib/chunkReload';

/**
 * Nota sobre `any`: la restricción debe ser `ComponentType<any>` — exactamente
 * la que usa React.lazy. Con `ComponentType<never>` o `<unknown>` TypeScript
 * rechaza la asignación en modo `strictFunctionTypes`, porque `ComponentClass`
 * declara `getDerivedStateFromProps` de forma contravariante y `never`/`unknown`
 * no encajan en esa posición. `any` desactiva esa comprobación de varianza,
 * que es justo lo que React hace en sus propios tipos.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    try {
      const module = await factory();
      // El chunk cargó: la aplicación está sincronizada con el servidor.
      markChunkLoadSuccess();
      return module;
    } catch (error) {
      if (isChunkLoadError(error)) {
        console.warn('[lazyWithRetry] chunk no disponible, intentando recargar:', error);

        if (reloadOnceForChunkError()) {
          // La recarga está en curso. Devolvemos una promesa que nunca resuelve
          // para que Suspense mantenga el PageLoader en pantalla mientras el
          // navegador descarga el documento nuevo (evita un flash de error).
          return new Promise<never>(() => {});
        }
      }

      // No es un fallo de chunk, o ya agotamos las recargas:
      // dejamos que el error llegue al errorElement / ErrorBoundary.
      throw error;
    }
  });
}
