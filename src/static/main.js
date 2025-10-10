// ...existing code...

function renderActivityCard(activity) {
  // ...existing code...
  const participantsHtml = `
    <div class="participants-section">
      <h5>Participants</h5>
      <ul class="participants-list">
        ${activity.participants.map(email => `<li>${email}</li>`).join('')}
      </ul>
    </div>
  `;
  // ...existing code...
  card.innerHTML = `
    <!-- ...existing activity info... -->
    ${participantsHtml}
    <!-- ...existing code... -->
  `;
  // ...existing code...
}

// ...existing code...