(() => {
  const cinema = document.getElementById('cinema');
  const screen = document.getElementById('screen');
  const external = document.getElementById('external');

  // Leave ordinary links intact for new tabs, unenhanced browsers and direct viewing.
  document.querySelectorAll('[data-play]').forEach(link => {
    link.addEventListener('click', event => {
      if (!cinema.showModal || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      external.href = link.href;
      const player = document.createElement('iframe');
      const video = new URL(link.href).searchParams.get('v');
      player.title = link.getAttribute('aria-label') || link.innerText.trim();
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen = true;
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      const source = new URL('https://www.youtube-nocookie.com/embed/' + video);
      source.search = new URLSearchParams({ autoplay: 1, playsinline: 1, rel: 0 });
      if (link.dataset.start) {
        source.searchParams.set('start', link.dataset.start);
        source.searchParams.set('end', 440);
      }
      player.src = source.href;
      cinema.showModal();
      screen.replaceChildren(player);
    });
  });
  cinema.addEventListener('close', () => screen.replaceChildren());

  document.querySelectorAll('.card-button').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => panel.showModal());
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
})();
