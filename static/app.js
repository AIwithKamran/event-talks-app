document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refresh-btn');
    const refreshIcon = document.getElementById('refresh-icon');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const loader = document.getElementById('loader');
    const notesContainer = document.getElementById('release-notes-container');
    const errorMessage = document.getElementById('error-message');

    // Theme toggle logic
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        let theme = 'light';
        if (document.body.classList.contains('dark-mode')) {
            theme = 'dark';
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
        localStorage.setItem('theme', theme);
    });

    fetchNotes();

    refreshBtn.addEventListener('click', () => {
        fetchNotes();
    });

    async function fetchNotes() {
        refreshIcon.classList.add('fa-spin');
        loader.classList.remove('hidden');
        notesContainer.innerHTML = '';
        errorMessage.classList.add('hidden');

        try {
            const response = await fetch('/api/release-notes');
            const result = await response.json();

            if (result.status === 'success') {
                renderNotes(result.data);
            } else {
                showError(result.message || 'Failed to fetch release notes.');
            }
        } catch (error) {
            showError('Network error while fetching release notes.');
            console.error(error);
        } finally {
            refreshIcon.classList.remove('fa-spin');
            loader.classList.add('hidden');
        }
    }

    function renderNotes(notes) {
        if (!notes || notes.length === 0) {
            notesContainer.innerHTML = '<p>No release notes found.</p>';
            return;
        }

        notes.forEach(note => {
            let plainTitle = note.title.replace(/<[^>]*>?/gm, ''); 
            let dateStr = new Date(note.updated).toLocaleDateString(undefined, {
                year: 'numeric', month: 'long', day: 'numeric'
            });

            let tweetText = `New BigQuery Update: ${plainTitle} #BigQuery #GoogleCloud`;
            let tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(note.link)}`;

            const card = document.createElement('div');
            card.className = 'note-card';

            card.innerHTML = `
                <div class="note-header">
                    <h2 class="note-title">${note.title}</h2>
                    <span class="note-date"><i class="fa-regular fa-calendar"></i> ${dateStr}</span>
                </div>
                <div class="note-content">
                    ${note.content}
                </div>
                <div class="note-actions">
                    <a href="${tweetUrl}" target="_blank" class="btn btn-tweet" title="Share this update on Twitter">
                        <i class="fa-brands fa-twitter"></i> Tweet about this
                    </a>
                </div>
            `;

            notesContainer.appendChild(card);
        });
    }

    function showError(message) {
        errorMessage.innerHTML = `<p style="color: red; padding: 1rem; background: #fee; border-radius: 8px;">${message}</p>`;
        errorMessage.classList.remove('hidden');
    }
});
