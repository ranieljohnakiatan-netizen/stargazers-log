const container = document.getElementById('starred-repositories');
const statusRegion = document.getElementById('starred-status');

async function loadEvents() {
  if (!container) {
    console.error('Starred repositories container not found.');
    return;
  }

  if (!statusRegion) {
    console.error('Status region not found.');
  }

  try {
    const response = await fetch('events.json');
    if (!response.ok) {
      throw new Error('Unable to load starred repositories.');
    }

    const data = await response.json();
    const events = Array.isArray(data) ? data : data.events || [];
    renderEvents(events);
  } catch (error) {
    renderError(error.message);
  }
}

function renderEvents(events) {
  container.replaceChildren();
  if (statusRegion) {
    statusRegion.textContent = '';
  }

  if (!events.length) {
    renderMessage('No starred repositories yet.');
    const emptyItem = document.createElement('li');
    emptyItem.className = 'repo-item';
    emptyItem.textContent = 'No starred repositories yet.';
    container.append(emptyItem);
    return;
  }

  events.forEach((event) => {
    const item = document.createElement('li');
    item.className = 'repo-item';

    const title = document.createElement('strong');
    title.className = 'repo-name';
    title.textContent = event.name || 'Unnamed repository';
    item.append(title);

    if (event.description) {
      const description = document.createElement('p');
      description.textContent = event.description;
      item.append(description);
    }

    const meta = document.createElement('p');
    meta.className = 'repo-meta';
    meta.textContent = 'Starred: ';

    const time = document.createElement('time');
    if (event.starred) {
      time.dateTime = event.starred;
      time.textContent = event.starred;
    } else {
      time.textContent = 'Unknown';
    }

    meta.append(time);
    item.append(meta);
    container.append(item);
  });
}

function renderError(message) {
  container.replaceChildren();
  renderMessage(message);

  const errorItem = document.createElement('li');
  errorItem.className = 'repo-item';
  errorItem.textContent = message;
  container.append(errorItem);
}

function renderMessage(message) {
  if (statusRegion) {
    statusRegion.textContent = message;
  }
}

loadEvents();
