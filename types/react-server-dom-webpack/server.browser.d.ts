declare module "react-server-dom-webpack/server.browser" {
  import { ReactNode } from "react";
  import type {
    ErrorInfo,
    ReactFormState,
  } from "react-dom/client";

/**
 * Bootstrap script descriptor for React Server Components
 */
export interface BootstrapScriptDescriptor {
  src: string;
  integrity?: string | undefined;
  crossOrigin?: string | undefined;
}

/**
 * React import map for module resolution
 */
export interface ReactImportMap {
  imports?: {
    [specifier: string]: string;
  } | undefined;
  integrity?: {
    [moduleURL: string]: string;
  } | undefined;
  scopes?: {
    [scope: string]: {
      [specifier: string]: string;
    };
  } | undefined;
}

/**
 * Options for renderToReadableStream
 */
export interface RenderToReadableStreamOptions {
  identifierPrefix?: string;
  importMap?: ReactImportMap | undefined;
  namespaceURI?: string;
  nonce?: string;
  bootstrapScriptContent?: string;
  bootstrapScripts?: Array<string | BootstrapScriptDescriptor>;
  bootstrapModules?: Array<string | BootstrapScriptDescriptor>;
  /**
   * Maximum length of the header content in unicode code units i.e. string.length.
   * Must be a positive integer if specified.
   * @default 2000
   */
  headersLengthHint?: number | undefined;
  progressiveChunkSize?: number;
  signal?: AbortSignal;
  onError?: (error: unknown, errorInfo: ErrorInfo) => string | void;
  onHeaders?: ((headers: Headers) => void) | undefined;
  formState?: ReactFormState | null;
}

/**
 * ReadableStream with additional React-specific properties
 */
export interface ReactDOMServerReadableStream extends ReadableStream {
  allReady: Promise<void>;
}

/**
 * Renders a React element to a ReadableStream.
 * This is the main function for React Server Components streaming.
 *
 * @param children - The React element to render
 * @param options - Optional configuration for rendering
 * @returns A Promise that resolves to a ReadableStream
 */
export function renderToReadableStream(
  children: ReactNode,
  options?: RenderToReadableStreamOptions,
): Promise<ReactDOMServerReadableStream>;

/**
 * Decodes a reply from the client
 */
export function decodeReply(
  body: string | FormData,
  options?: { prefix?: string },
): Promise<unknown>;

/**
 * Decodes an action from the client
 */
export function decodeAction(
  body: FormData,
  serverReference: unknown,
): Promise<unknown>;

/**
 * Decodes form state from the client
 */
export function decodeFormState(
  actionResult: unknown,
  body: FormData,
): Promise<unknown>;

/**
 * Registers a server reference
 */
export function registerServerReference(
  reference: unknown,
  id: string,
  encodeFormAction?: (id: string) => string,
): unknown;

/**
 * Registers a client reference
 */
export function registerClientReference(
  reference: unknown,
  id: string,
  async?: boolean,
): unknown;

/**
 * Creates a client module proxy
 */
export function createClientModuleProxy(
  id: string,
): unknown;

/**
 * Creates a temporary reference set
 */
export function createTemporaryReferenceSet(): Set<unknown>;
}

