(() => {
  const choice = new URLSearchParams(location.search).get('h2');
  if (['oranienbaum', 'cormorant', 'golos'].includes(choice)) {
    document.documentElement.dataset.heading = choice;
  }
})();
