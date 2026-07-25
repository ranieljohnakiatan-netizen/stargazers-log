const container = document.getElementById('starred-repositories');

async function loadEvents() {
  try {
    const response = await fetch('events.json');
    if (!response.ok) {
      throw new Error('Unable to load starred repositories.');
    }

    const data = await response.json();
    renderEvents(data.events || []);
  } catch (error) {
    container.innerHTML = `<li class="repo-item">${error.message}</li>`;
  }
}

function renderEvents(events) {
  if (!events.length) {
    container.innerHTML = '<li class="repo-item">No starred repositories yet.</li>';
    return;
  }

  const markup = events
    .map(
      (event) => `
        <li class="repo-item">
          <span class="repo-name">${event.name}</span>
          <div>${event.description || 'No description provided.'}</div>
          <div class="repo-meta">Language: ${event.language || 'Unknown'} • Starred: ${event.starredAt || 'Unknown'}</div>
        </li>
      `
    )
    .join('');

  container.innerHTML = markup;
}

loadEvents();
