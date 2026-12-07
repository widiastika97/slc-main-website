function enableTeamSearch(root) {
  if (typeof TomSelect !== 'function') return;
  for (const select of root.querySelectorAll('select[data-team-search]')) {
    if (select.tomselect) continue;
    new TomSelect(select, {
      dropdownParent: 'body',
      render: { no_results: () => '<div class="no-results">Tim tidak ditemukan</div>' },
      onInitialize() {
        this.wrapper.classList.add('team-search');
        const name = select.getAttribute('aria-label');
        if (name) this.control_input.setAttribute('aria-label', name);
      }
    });
  }
}
