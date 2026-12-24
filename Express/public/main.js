const API = 'http://localhost:3000';

    document.getElementById('load').addEventListener('click', async () => {
      const list = document.getElementById('list');
      const error = document.getElementById('error');
      error.textContent = '';

      try {
        const res = await fetch(`${API}/books`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const books = await res.json();
        list.innerHTML = '';
        books.forEach((b) => {
          const li = document.createElement('li');
          li.textContent = `${b.title} - ${b.author}`;
          list.appendChild(li);
        });
      } catch (err) {
        error.textContent = err.message;
      }
    });