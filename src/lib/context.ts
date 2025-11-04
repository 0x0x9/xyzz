
// This file can't use 'use client' because it needs to be environment-agnostic.
// We'll rely on window checks for browser-specific APIs.

import type { Context } from './clone/types';

// AC: prépare une API cible future
let externalContextProvider: (() => Partial<Context>) | null = null;

export function getActiveContext(): Context {
    const baseContext: Context = {};

    if (typeof window !== 'undefined') {
        baseContext.url = window.location.href;
        const selection = window.getSelection();
        if (selection) {
            baseContext.selectionText = selection.toString();
        }
    }

    if (externalContextProvider) {
        return { ...baseContext, ...externalContextProvider() };
    }

    return baseContext;
}

export function setExternalContextProvider(provider: () => Partial<Context>) {
    externalContextProvider = provider;
}
