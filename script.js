const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

// Dynamic placeholder animation
const searchInput = document.getElementById('searchInput');
const words = ["Radiation impact on body...", "Space microbes...", "Nutrient sources...", "Growth of plant..."];
let wordIndex = 0;

function changePlaceholder() {
  searchInput.setAttribute("placeholder", words[wordIndex]);
  wordIndex = (wordIndex + 1) % words.length;
}

setInterval(changePlaceholder, 2000);

// Format AI response to handle paragraphs and lists
function formatResponse(text) {
  // Split by double newlines for paragraphs
  let paragraphs = text.split('\n\n').filter(p => p.trim());
  let html = '';

  paragraphs.forEach(paragraph => {
    // Detect list items (e.g., starting with •, -, *, or numbers like 1.)
    const listRegex = /^[\•\-\*\d+\.]\s+/gm;
    if (paragraph.match(listRegex)) {
      let items = paragraph.split('\n').filter(item => item.trim());
      html += '<ul>';
      items.forEach(item => {
        // Remove list markers (•, -, *, 1., etc.)
        const cleanItem = item.replace(/^[\•\-\*\d+\.]\s+/, '');
        if (cleanItem) html += `<li>${cleanItem}</li>`;
      });
      html += '</ul>';
    } else {
      // Treat as paragraph
      html += `<p>${paragraph}</p>`;
    }
  });

  return html || '<p>No response content available.</p>';
}

document.addEventListener('DOMContentLoaded', function() {
  const searchButton = document.querySelector('.search-box button');
  const resultDiv = document.getElementById('result');

  searchButton.addEventListener('click', async function() {
    const query = searchInput.value.trim();
    if (!query) {
      resultDiv.innerHTML = '<p class="error">Please enter a search query.</p>';
      return;
    }

    resultDiv.innerHTML = '<p class="loading">Loading response...</p>';

    try {
      const response = await fetch('https://www.chatbase.co/api/v1/chat', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer 27ee8630-e824-4b3f-a2a9-93b7e9ca4c3a', // Replace with your Chatbase API key
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [{ content: query, role: 'user' }],
          chatbotId: 'hH6BHJZifr_Qrdi1mk7fB',
          stream: false,
          temperature: 0
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'API request failed');
      }

      const data = await response.json();
      resultDiv.innerHTML = `<h3>AI Response:</h3>${formatResponse(data.text)}`;
    } catch (error) {
      resultDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
  });
});
