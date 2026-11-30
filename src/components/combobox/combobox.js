export function initComboboxes(root = document) {
  const containers = root.querySelectorAll('[data-combobox]');

  containers.forEach((container) => {
    const input = container.querySelector('[role="combobox"]');
    const toggle = container.querySelector('.combobox__toggle');
    const listbox = container.querySelector('[role="listbox"]');
    const status = container.querySelector('[role="status"]');
    const options = Array.from(listbox.querySelectorAll('[role="option"]'));

    if (!input || !listbox || !options.length) return;

    let activeIndex = -1;

    // Create reusable empty-state message node
    const emptyEl = document.createElement('li');
    emptyEl.className = 'combobox__empty';
    emptyEl.textContent = 'No matching options';
    emptyEl.hidden = true;
    listbox.appendChild(emptyEl);

    const getVisibleOptions = () => options.filter((opt) => !opt.hidden);

    const setExpanded = (open) => {
      input.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-expanded', String(open));

      if (open && !listbox.matches(':popover-open')) {
        listbox.showPopover();
      } else if (!open && listbox.matches(':popover-open')) {
        listbox.hidePopover();
        setActiveOption(-1);
      }
    };

    const setActiveOption = (index) => {
      const visible = getVisibleOptions();
      options.forEach((opt) => delete opt.dataset.active);

      if (index < 0 || index >= visible.length) {
        activeIndex = -1;
        input.setAttribute('aria-activedescendant', '');
        return;
      }

      activeIndex = index;
      const activeOpt = visible[activeIndex];
      activeOpt.dataset.active = 'true';
      input.setAttribute('aria-activedescendant', activeOpt.id);
      activeOpt.scrollIntoView({ block: 'nearest' });
    };

    const selectOption = (option) => {
      options.forEach((opt) => opt.setAttribute('aria-selected', String(opt === option)));
      input.value = option.textContent.trim();
      setExpanded(false);
      input.focus();
    };

    const filterOptions = (query) => {
      const term = query.trim().toLowerCase();
      let visibleCount = 0;

      options.forEach((opt) => {
        const matches = opt.textContent.toLowerCase().includes(term);
        opt.hidden = !matches;
        if (matches) visibleCount++;
      });

      emptyEl.hidden = visibleCount > 0;
      setActiveOption(visibleCount > 0 ? 0 : -1);

      if (status) {
        status.textContent =
          visibleCount === 0
            ? 'No matching options.'
            : `${visibleCount} option${visibleCount === 1 ? '' : 's'} available.`;
      }
    };

    // Input typing & focus
    input.addEventListener('input', () => {
      filterOptions(input.value);
      setExpanded(true);
    });

    input.addEventListener('focus', () => {
      filterOptions(input.value);
      setExpanded(true);
    });

    // Keyboard navigation while focus stays on <input>
    input.addEventListener('keydown', (event) => {
      const visible = getVisibleOptions();
      const isOpen = listbox.matches(':popover-open');

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          if (!isOpen) {
            setExpanded(true);
            setActiveOption(0);
          } else {
            setActiveOption((activeIndex + 1) % visible.length);
          }
          break;

        case 'ArrowUp':
          event.preventDefault();
          if (!isOpen) {
            setExpanded(true);
            setActiveOption(visible.length - 1);
          } else {
            setActiveOption((activeIndex - 1 + visible.length) % visible.length);
          }
          break;

        case 'Enter':
          if (isOpen && activeIndex >= 0 && visible[activeIndex]) {
            event.preventDefault();
            selectOption(visible[activeIndex]);
          }
          break;

        case 'Escape':
          if (isOpen) {
            event.preventDefault();
            setExpanded(false);
          }
          break;
      }
    });

    // Toggle button & option clicks
    toggle?.addEventListener('click', () => {
      const isOpen = listbox.matches(':popover-open');
      if (isOpen) {
        setExpanded(false);
      } else {
        filterOptions('');
        setExpanded(true);
        input.focus();
      }
    });

    listbox.addEventListener('click', (event) => {
      const clickedOption = event.target.closest('[role="option"]');
      if (clickedOption && !clickedOption.hidden) {
        selectOption(clickedOption);
      }
    });

    // Close when clicking outside the combobox or its top-layer listbox
    document.addEventListener('pointerdown', (event) => {
      if (!container.contains(event.target) && !listbox.contains(event.target)) {
        setExpanded(false);
      }
    });
  });
}
