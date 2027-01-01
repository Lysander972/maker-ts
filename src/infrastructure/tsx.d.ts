export {}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      TSX_DISABLE_CACHE?: string
    }
  }
}
