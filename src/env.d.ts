/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endpoint that receives quote enquiries as JSON POST. Optional. */
  readonly VITE_ENQUIRY_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
