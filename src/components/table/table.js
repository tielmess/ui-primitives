const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

export function initTables(root = document) {
  const containers = root.querySelectorAll('[data-table]');

  containers.forEach((container) => {
    const table = container.querySelector('table');
    const tbody = table?.querySelector('tbody');
    const headers = Array.from(table?.querySelectorAll('thead th') || []);
    const selectAll = container.querySelector('[data-select-all]');
    const statusEl = container.querySelector('[data-selection-status]');

    if (!table || !tbody) return;

    const getRowCheckboxes = () => Array.from(tbody.querySelectorAll('[data-row-select]'));

    // 1. Selection & Indeterminate Tri-State Sync
    const syncSelectionState = () => {
      const checkboxes = getRowCheckboxes();
      const checkedCount = checkboxes.filter((cb) => cb.checked).length;

      if (selectAll) {
        selectAll.checked = checkboxes.length > 0 && checkedCount === checkboxes.length;
        selectAll.indeterminate = checkedCount > 0 && checkedCount < checkboxes.length;
      }

      if (statusEl) {
        statusEl.textContent = `${checkedCount} row${checkedCount === 1 ? '' : 's'} selected`;
      }
    };

    selectAll?.addEventListener('change', () => {
      getRowCheckboxes().forEach((cb) => {
        cb.checked = selectAll.checked;
      });
      syncSelectionState();
    });

    tbody.addEventListener('change', (event) => {
      if (event.target.matches('[data-row-select]')) {
        syncSelectionState();
      }
    });

    // 2. Accessible Column Sorting
    const sortButtons = Array.from(table.querySelectorAll('[data-sort-col]'));

    sortButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const th = button.closest('th');
        const colIndex = Number(button.dataset.sortCol);
        const sortType = button.dataset.sortType || 'string';
        const currentDir = th.getAttribute('aria-sort');
        const nextDir = currentDir === 'ascending' ? 'descending' : 'ascending';

        // Reset sibling headers
        headers.forEach((header) => {
          if (header.hasAttribute('aria-sort')) {
            header.setAttribute('aria-sort', header === th ? nextDir : 'none');
          }
        });

        const rows = Array.from(tbody.querySelectorAll('tr'));
        const multiplier = nextDir === 'ascending' ? 1 : -1;

        rows.sort((rowA, rowB) => {
          const cellA = rowA.cells[colIndex];
          const cellB = rowB.cells[colIndex];
          const valA = cellA?.dataset.sortValue ?? cellA?.textContent.trim() ?? '';
          const valB = cellB?.dataset.sortValue ?? cellB?.textContent.trim() ?? '';

          if (sortType === 'number') {
            return (Number(valA) - Number(valB)) * multiplier;
          }
          return collator.compare(valA, valB) * multiplier;
        });

        // Re-append in sorted order (moves existing DOM nodes cleanly without cloning)
        tbody.append(...rows);
      });
    });
  });
}
