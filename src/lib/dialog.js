// Replaces the browser's alert, confirm and prompt boxes with the app's own dialog.
let open = null;
export const registerDialog = (handler) => { open = handler; };

export const confirmDialog = (message, options = {}) => open({ kind: 'confirm', message, ...options });
export const promptDialog = (message, options = {}) => open({ kind: 'prompt', message, ...options });
export const alertDialog = (message, options = {}) => open({ kind: 'alert', message, ...options });
