export async function mount(tagName, props = {}) {
  const el = document.createElement(tagName);
  Object.entries(props).forEach(([key, value]) => {
    el[key] = value;
  });
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

export function unmount(el) {
  el.remove();
}

export async function nextFrame() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}
