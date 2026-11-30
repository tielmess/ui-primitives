export function initTabs(root = document) {
  const containers = root.querySelectorAll('[data-tabs]');

  containers.forEach((container) => {
    const tablist = container.querySelector('[role="tablist"]');
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    const panels = Array.from(container.querySelectorAll('[role="tabpanel"]'));

    if (!tablist || !tabs.length) return;

    const activateTab = (nextTab, { focus = true } = {}) => {
      tabs.forEach((tab) => {
        const isSelected = tab === nextTab;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
      });

      const targetPanelId = nextTab.getAttribute('aria-controls');
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetPanelId;
      });

      if (focus) nextTab.focus();
    };

    tablist.addEventListener('click', (event) => {
      const clickedTab = event.target.closest('[role="tab"]');
      if (clickedTab && tablist.contains(clickedTab)) {
        activateTab(clickedTab, { focus: false });
      }
    });

    tablist.addEventListener('keydown', (event) => {
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      let nextIndex = null;

      switch (event.key) {
        case 'ArrowRight':
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case 'ArrowLeft':
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      activateTab(tabs[nextIndex]);
    });
  });
}
