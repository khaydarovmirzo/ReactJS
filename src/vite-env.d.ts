/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OPENWEATHER_KEY: string
  readonly VITE_DEFAULT_CITY?: string
  readonly VITE_DEFAULT_LANG?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
