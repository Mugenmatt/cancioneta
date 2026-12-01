import type { GamePhase } from '@/games/registry';

export const GAME_FLOW_TEXT = {
  games: 'Juegos',
  gamesSubtitle: 'Formas de empezar',
  overview: (games: number, fase0: number) => `${games} juegos, ${fase0} ejercicios de calentamiento.`,
  filterLabel: 'Filtrar por fase',
  searchPlaceholder: 'Buscar por nombre, tema o consigna…',
  searchLabel: 'Buscar juegos',
  notFoundTitle: 'No encontramos ese juego',
  seeAll: 'Ver todos',
  emptySearchTitle: 'No hay juegos con esa búsqueda.',
  emptySearchBody: 'Probá con otro nombre, tema o consigna.',
  clearSearch: 'Limpiar búsqueda',
  fase0Number: 'F0',
  number: (value: number) => String(value).padStart(2, '0'),
  begin: 'Comenzar',
  privacyNote: 'Ningún juego cambia tu letra sin una acción explícita. Nada se guarda al salir.',
  tag: (value: string) => `#${value}`,
  objective: 'Objetivo',
  stepsTitle: 'Paso a paso',
  examplesTitle: 'Ejemplos',
  steps: [
    'Leé la consigna y mirá los estímulos que aparecen.',
    'Jugá las veces que quieras: el azar cambia en cada tirada.',
    'Cuando encuentres algo que te sirva, lleválo al cuaderno.',
  ],
  examples: (summary: string, tags: readonly string[]) => [
    summary,
    ...tags.map((tag) => `Si aparece «${tag}», probá usarlo como punto de partida.`),
  ],
} as const;

export const PHASE_LABEL: Record<GamePhase, string> = {
  fase0: 'Fase 0 · Calentar',
  original: 'Los originales',
  nuevo: 'Nuevos juegos',
};

export const PHASE_GROUP_LABEL: Record<GamePhase, string> = {
  fase0: 'Material',
  original: 'Magia',
  nuevo: 'Estructura',
};
