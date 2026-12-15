/**
 * chunkReload — Manejo de fallos al cargar módulos dinámicos (code splitting).
 *
 * Problema que resuelve:
 *   Al publicar una nueva build, Vite genera nombres con hash nuevos
 *   (p. ej. SurveysPage-5PQcuOZP.js) y elimina los anteriores del servidor.
 *   Un usuario que tiene el index.html en caché sigue apuntando al chunk viejo,
 *   el import dinámico devuelve 404 y React Router lanza:
 *     "Failed to fetch dynamically imported module"
 *
 * Estrategia:
 *   1. Detectar si el error es realmente un fallo de carga de chunk.
 *   2. Recargar la página UNA sola vez (con enfriamiento) para obtener el
 *      index.html nuevo y, con él, los nombres de chunk correctos.
 *   3. Si tras recargar sigue fallando, NO entrar en bucle: dejar que el
 *      errorElement / ErrorBoundary muestre la UI de recuperación.
 */

/** Marca temporal de la última recarga automática. */
const RELOAD_AT_KEY = 'app:chunk-reload-at';

/** Número de recargas automáticas realizadas en esta pestaña. */
const RELOAD_COUNT_KEY = 'app:chunk-reload-count';

/** Tiempo mínimo entre dos recargas automáticas. */
const RELOAD_COOLDOWN_MS = 10_000;

/** Máximo de recargas automáticas por sesión de pestaña. */
const MAX_AUTO_RELOADS = 2;

/**
 * Patrones que identifican un fallo de carga de módulo.
 * Incluye el caso de nginx devolviendo index.html (text/html) para un .js
 * inexistente por culpa de un `try_files` demasiado amplio.
 */
const CHUNK_ERROR_PATTERNS: readonly RegExp[] = [
  /failed to fetch dynamically imported module/i,
  /error loading dynamically imported module/i,
  /importing a module script failed/i,
  /failed to load module script/i,
  /mime type of "?text\/html"?/i,
  /unexpected token ['"]?</i,
  /loading (?:css )?chunk \d+ failed/i,
  /cannot find module/i,
];

/** Nombres de error que usan algunos bundlers para este fallo. */
const CHUNK_ERROR_NAMES = new Set(['ChunkLoadError', 'VitePreloadError']);

interface ErrorLike {
  name?: string;
  message?: string;
}

function toMessage(error: unknown): string {
  if (typeof error === 'string') return error;
  if (error instanceof Error) return `${error.name}: ${error.message}`;
  if (typeof error === 'object' && error !== null) {
    const { name, message } = error as ErrorLike;
    return `${name ?? ''}: ${message ?? ''}`;
  }
  return String(error);
}

/** ¿El error corresponde a un módulo dinámico que no se pudo descargar? */
export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;

  if (typeof error === 'object' && error !== null) {
    const { name } = error as ErrorLike;
    if (name && CHUNK_ERROR_NAMES.has(name)) return true;
  }

  const message = toMessage(error);
  return CHUNK_ERROR_PATTERNS.some((pattern) => pattern.test(message));
}

interface StorageSnapshot {
  lastReloadAt: number;
  reloadCount: number;
}

function readState(): StorageSnapshot {
  try {
    return {
      lastReloadAt: Number(sessionStorage.getItem(RELOAD_AT_KEY) ?? 0) || 0,
      reloadCount: Number(sessionStorage.getItem(RELOAD_COUNT_KEY) ?? 0) || 0,
    };
  } catch {
    // sessionStorage puede estar bloqueado (modo privado, cookies off).
    return { lastReloadAt: 0, reloadCount: 0 };
  }
}

/**
 * Recarga la página una única vez para obtener los chunks de la build actual.
 *
 * @returns `true` si se disparó la recarga; `false` si se alcanzó el límite
 *          (en cuyo caso hay que mostrar la UI de error, no recargar).
 */
export function reloadOnceForChunkError(): boolean {
  if (typeof window === 'undefined') return false;

  const { lastReloadAt, reloadCount } = readState();
  const now = Date.now();

  // Recarga reciente o límite alcanzado -> no recargar (evita bucle infinito).
  if (now - lastReloadAt < RELOAD_COOLDOWN_MS) return false;
  if (reloadCount >= MAX_AUTO_RELOADS) return false;

  try {
    sessionStorage.setItem(RELOAD_AT_KEY, String(now));
    sessionStorage.setItem(RELOAD_COUNT_KEY, String(reloadCount + 1));
  } catch {
    // Si no se puede persistir el guard, no recargamos: preferimos mostrar
    // el error antes que arriesgar un bucle de recargas.
    return false;
  }

  window.location.reload();
  return true;
}

/** Se llama cuando un chunk se cargó bien: la app está sana, reinicia el guard. */
export function markChunkLoadSuccess(): void {
  try {
    sessionStorage.removeItem(RELOAD_AT_KEY);
    sessionStorage.removeItem(RELOAD_COUNT_KEY);
  } catch {
    /* sin storage, nada que limpiar */
  }
}

/** ¿Quedan recargas automáticas disponibles para esta pestaña? */
export function canAutoReload(): boolean {
  const { lastReloadAt, reloadCount } = readState();
  return (
    reloadCount < MAX_AUTO_RELOADS &&
    Date.now() - lastReloadAt >= RELOAD_COOLDOWN_MS
  );
}

interface VitePreloadErrorEvent extends Event {
  payload: unknown;
}

/**
 * Registra el listener de `vite:preloadError` (Vite 5+).
 * Se emite cuando falla la precarga de un módulo dinámico.
 *
 * @returns función para desregistrar el listener.
 */
export function installChunkErrorHandler(): () => void {
  if (typeof window === 'undefined') return () => {};

  const handler = (event: Event): void => {
    const { payload } = event as VitePreloadErrorEvent;
    console.warn('[chunkReload] fallo al precargar módulo dinámico:', payload);

    // Evita que Vite vuelva a lanzar el error si vamos a recargar nosotros.
    if (reloadOnceForChunkError()) {
      event.preventDefault();
    }
    // Si no recargamos, dejamos propagar el error para que lo capture
    // el errorElement de la ruta y muestre la UI de recuperación.
  };

  const eventName = 'vite:preloadError' as keyof WindowEventMap;
  window.addEventListener(eventName, handler);
  return () => window.removeEventListener(eventName, handler);
}
