// Nudges from the API to the background workers. The upload claim loops
// back off while the queue is empty (every idle poll is billed egress on a
// hosted Supabase), so a freshly queued upload wakes them instead of waiting
// out the longest idle interval. In WORKERS_MODE=thread the loops live in a
// worker_thread and the nudge crosses as a message; in "inline" mode they
// listen in this same thread; in "none" mode nothing hears it and the idle
// poll alone picks the job up.

export const UPLOAD_QUEUED_SIGNAL = "upload-queued";

const uploadQueuedListeners = new Set<() => void>();
let forwardSignal: ((signal: string) => void) | null = null;

/** Called by each upload claim loop; returns the unsubscribe function. */
export function onUploadQueued(listener: () => void): () => void {
  uploadQueuedListeners.add(listener);
  return () => {
    uploadQueuedListeners.delete(listener);
  };
}

/** index.ts forwards signals to the worker thread through this. */
export function setWorkerSignalForwarder(
  forward: ((signal: string) => void) | null,
): void {
  forwardSignal = forward;
}

function wakeUploadListeners(): void {
  for (const listener of uploadQueuedListeners) listener();
}

/** A new upload processing job exists: wake whoever claims them. */
export function notifyUploadQueued(): void {
  wakeUploadListeners();
  try {
    forwardSignal?.(UPLOAD_QUEUED_SIGNAL);
  } catch {
    // A thread mid-restart cannot take the message; the idle poll covers it.
  }
}

/** Worker-thread side: true when `message` was a signal and was handled. */
export function handleWorkerSignal(message: unknown): boolean {
  if (message !== UPLOAD_QUEUED_SIGNAL) return false;
  wakeUploadListeners();
  return true;
}
