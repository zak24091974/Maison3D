// Maison 3D: the parchment map's bundle loads only when a dashboard shows the parchment card.

import { FRONTEND_VERSION } from "./building-controller.ts";

let loading: Promise<unknown> | undefined;

export function loadParchment(): Promise<unknown> {
  const url = new URL(
    `./maison3d-parchment.js?v=${FRONTEND_VERSION}`,
    new URL(import.meta.url),
  ).href;
  loading ??= import(/* @vite-ignore */ url).catch((err) => {
    loading = undefined;
    throw err;
  });
  return loading;
}
