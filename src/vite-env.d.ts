/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
    readonly VITE_REVIEWS_MODE?: "mock" | "http";
}
interface ImportMeta { readonly env: ImportMetaEnv }
