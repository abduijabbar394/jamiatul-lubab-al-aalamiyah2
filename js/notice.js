/* ============================================
   NOTICE.JS - Data management for Notice Board
   ============================================ */

const NOTICE_KEY = 'jamiatul_lubab_notices';

function getNotices() {
  const notices = localStorage.getItem(NOTICE_KEY);
  try {
    return notices ? JSON.parse(notices) : [];
  } catch(e) { return []; }
}

function saveNotice(notice) {
  const list = getNotices();
  notice.id = Date.now();
  list.unshift(notice);
  localStorage.setItem(NOTICE_KEY, JSON.stringify(list));
}

function deleteNotice(id) {
  const list = getNotices().filter(n => n.id !== id);
  localStorage.setItem(NOTICE_KEY, JSON.stringify(list));
}

function renderNotices(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const list = getNotices();
  
  // Create HTML for dynamic notices (beyond the hardcoded pads)
  const dynamicHTML = list.map(item => `
    <div class="notice-card" data-aos="fade-up">
      <span class="notice-date"><i class="far fa-calendar-alt"></i> ${item.date}</span>
      <h3>${item.title}</h3>
      <div class="notice-pdf-preview" style="height: 300px; border-radius: 12px; overflow: hidden; margin-bottom: 24px; border: 2px solid var(--gold-light); background: #fdfdfd;">
         <iframe src="${item.pdf_link}#toolbar=0" width="100%" height="100%" style="border: none;"></iframe>
      </div>
      <p style="margin-bottom: 20px; line-height: 1.6; color: #444;">${item.desc}</p>
      <div class="notice-footer">
        <a href="${item.pdf_link}" class="pdf-download-btn" download style="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 12px; background: var(--green-dark); color: white; border-radius: 8px; text-decoration: none;">
          <i class="fas fa-file-pdf"></i> PDF ডাউনলোড করুন
        </a>
      </div>
    </div>
  `).join('');

  // Append dynamic notices to the container (the pads are already there in HTML)
  container.insertAdjacentHTML('afterbegin', dynamicHTML);
}

// Global initialization
window.addEventListener('load', () => {
    if (document.getElementById('noticeContainer')) {
        renderNotices('noticeContainer');
    }
});
