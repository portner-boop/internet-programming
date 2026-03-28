export function getElement<T extends Element>(selector: string): T | null {
  return document.querySelector<T>(selector);
}

export function setAlert(
  element: HTMLElement | null,
  message: string,
  type: 'success' | 'danger' | 'info' = 'info',
): void {
  if (!element) {
    return;
  }

  element.className = `alert alert-${type} mt-3 mb-0`;
  element.textContent = message;
  element.hidden = false;
}

export function clearAlert(element: HTMLElement | null): void {
  if (!element) {
    return;
  }

  element.hidden = true;
  element.textContent = '';
}
