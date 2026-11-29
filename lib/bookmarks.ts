"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "sahani.bookmarks";
const CHANGE_EVENT = "sahani-bookmarks-change";
const EMPTY: string[] = [];

let cachedRaw: string | null | undefined;
let cachedIds: string[] = EMPTY;

function parseBookmarks(raw: string | null): string[] {
  if (raw === cachedRaw) return cachedIds;
  cachedRaw = raw;
  try {
    cachedIds = raw ? (JSON.parse(raw) as string[]) : EMPTY;
  } catch {
    cachedIds = EMPTY;
  }
  return cachedIds;
}

export function readBookmarks(): string[] {
  if (typeof window === "undefined") return EMPTY;
  return parseBookmarks(localStorage.getItem(KEY));
}

export function writeBookmarks(ids: string[]) {
  const next = ids.length ? ids : EMPTY;
  const raw = JSON.stringify(next);
  localStorage.setItem(KEY, raw);
  cachedRaw = raw;
  cachedIds = next;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CHANGE_EVENT, handler);
  };
}

function getServerSnapshot() {
  return EMPTY;
}

function clientReadySubscribe() {
  return () => {};
}

function getClientReady() {
  return true;
}

function getServerReady() {
  return false;
}

export function useBookmarks() {
  const ids = useSyncExternalStore(subscribe, readBookmarks, getServerSnapshot);
  const ready = useSyncExternalStore(clientReadySubscribe, getClientReady, getServerReady);

  const toggle = useCallback((id: string) => {
    const current = readBookmarks();
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    writeBookmarks(next);
  }, []);

  const remove = useCallback((id: string) => {
    const current = readBookmarks();
    if (!current.includes(id)) return;
    writeBookmarks(current.filter((x) => x !== id));
  }, []);

  return { ids, ready, toggle, remove, has: (id: string) => ids.includes(id) };
}
