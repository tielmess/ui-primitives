import { initTabs } from './components/tabs/tabs.js';
import { createToaster } from './components/toast/toast.js';
import { initComboboxes } from './components/combobox/combobox.js';
import { initTables } from './components/table/table.js';

export { initTabs, createToaster, initComboboxes, initTables };

export function initAll(root = document) {
  initTabs(root);
  initComboboxes(root);
  initTables(root);

  return {
    toaster: createToaster(),
  };
}
