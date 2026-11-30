export function createToaster({
  regionSelector = '#toast-region',
  templateSelector = '#toast-template',
  defaultDuration = 5000,
} = {}) {
  const region = document.querySelector(regionSelector);
  const template = document.querySelector(templateSelector);

  if (!region || !template) return null;

  const dismiss = (toastEl) => {
    if (!toastEl || toastEl.dataset.closing === 'true') return;
    toastEl.dataset.closing = 'true';

    const removeToast = () => {
      toastEl.remove();
      if (region.children.length === 0 && region.matches(':popover-open')) {
        region.hidePopover();
      }
    };

    // Wait for CSS exit transition, with a safety fallback for reduced motion
    toastEl.addEventListener('transitionend', removeToast, { once: true });
    setTimeout(removeToast, 300);
  };

  const notify = ({ title, message = '', variant = 'default', duration = defaultDuration }) => {
    const fragment = template.content.cloneNode(true);
    const toastEl = fragment.querySelector('.toast');
    const titleEl = fragment.querySelector('.toast__title');
    const messageEl = fragment.querySelector('.toast__message');
    const closeBtn = fragment.querySelector('.toast__close');

    toastEl.dataset.variant = variant;
    titleEl.textContent = title;

    if (message) {
      messageEl.textContent = message;
    } else {
      messageEl.remove();
    }

    // Ensure region is promoted to Top Layer before appending
    if (!region.matches(':popover-open')) {
      region.showPopover();
    }

    region.appendChild(toastEl);
    closeBtn.addEventListener('click', () => dismiss(toastEl));

    // Auto-dismiss timer with pause-on-hover and pause-on-focus
    if (duration > 0) {
      let remaining = duration;
      let startTime = Date.now();
      let timerId = setTimeout(() => dismiss(toastEl), remaining);

      const pause = () => {
        clearTimeout(timerId);
        remaining -= Date.now() - startTime;
      };

      const resume = () => {
        if (toastEl.dataset.closing === 'true') return;
        startTime = Date.now();
        timerId = setTimeout(() => dismiss(toastEl), Math.max(remaining, 1000));
      };

      toastEl.addEventListener('mouseenter', pause);
      toastEl.addEventListener('mouseleave', resume);
      toastEl.addEventListener('focusin', pause);
      toastEl.addEventListener('focusout', resume);
    }

    return toastEl;
  };

  return { notify, dismiss };
}
