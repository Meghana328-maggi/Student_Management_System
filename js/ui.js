/**
 * UI Module - Manages shared templates, dark mode, toasts, modals, keyboard shortcuts, and responsiveness.
 */
const UI = (() => {
  const THEME_KEY = 'sms_theme_mode';

  // Injected HTML Templates
  const getSidebarTemplate = (activePage) => `
    <div class="sidebar-brand">
      <img src="images/logo.png" alt="SMS Logo" class="brand-logo">
      <span class="brand-name">EduSphere</span>
    </div>
    <ul class="sidebar-menu">
      <li>
        <a href="index.html" class="menu-item ${activePage === 'home' ? 'active' : ''}" data-shortcut="H">
          <svg class="icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>Home</span>
          <span class="badge-shortcut">Alt+H</span>
        </a>
      </li>
      <li>
        <a href="dashboard.html" class="menu-item ${activePage === 'dashboard' ? 'active' : ''}" data-shortcut="D">
          <svg class="icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
          <span>Dashboard</span>
          <span class="badge-shortcut">Alt+D</span>
        </a>
      </li>
      <li>
        <a href="students.html" class="menu-item ${activePage === 'students' ? 'active' : ''}" data-shortcut="S">
          <svg class="icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          <span>Student Directory</span>
          <span class="badge-shortcut">Alt+S</span>
        </a>
      </li>
      <li>
        <a href="add-student.html" class="menu-item ${activePage === 'add-student' ? 'active' : ''}" data-shortcut="A">
          <svg class="icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Add Student</span>
          <span class="badge-shortcut">Alt+A</span>
        </a>
      </li>
    </ul>
    <div class="sidebar-footer">
      <button class="theme-toggle-btn" id="sidebar-theme-toggle" aria-label="Toggle Dark Mode">
        <svg class="icon sun-icon" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
        <svg class="icon moon-icon" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
        <span class="toggle-text">Dark Mode</span>
        <span class="badge-shortcut" style="margin-left:auto;">Alt+L</span>
      </button>
      <div class="user-profile-summary">
        <img src="images/avatar.png" alt="Admin Avatar" class="user-avatar-mini">
        <div class="user-info-mini">
          <span class="user-name-mini">Bhagya Chand</span>
          <span class="user-role-mini">Administrator</span>
        </div>
      </div>
    </div>
  `;

  const getHeaderTemplate = (title, breadcrumbs = []) => {
    const breadcrumbHTML = breadcrumbs.map((b, index) => {
      if (index === breadcrumbs.length - 1) {
        return `<span class="breadcrumb-item active">${b.name}</span>`;
      }
      return `<a href="${b.link}" class="breadcrumb-item">${b.name}</a>`;
    }).join(' <span class="breadcrumb-separator">/</span> ');

    return `
      <div class="header-left">
        <button class="mobile-toggle" id="mobile-sidebar-toggle" aria-label="Toggle Sidebar">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <div class="breadcrumb-container">
          <div class="breadcrumb-crumbs">${breadcrumbHTML}</div>
          <h1 class="header-title">${title}</h1>
        </div>
      </div>
      <div class="header-right">
        <div class="quick-stats-top">
          <span class="top-stat" id="top-counter-total">Total Students: <strong id="top-total-val">0</strong></span>
        </div>
        <div class="system-time" id="system-clock">00:00:00</div>
      </div>
    `;
  };

  // Toast System Container
  let toastContainer = null;
  const createToastContainer = () => {
    if (toastContainer) return;
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  };

  // Confirmation Modal Container
  let modalContainer = null;
  const createModalContainer = () => {
    if (modalContainer) return;
    modalContainer = document.createElement('div');
    modalContainer.className = 'modal-backdrop';
    modalContainer.id = 'confirm-modal-backdrop';
    document.body.appendChild(modalContainer);
  };

  // Loading Spinner Element
  let loadingSpinner = null;
  const createSpinner = () => {
    if (loadingSpinner) return;
    loadingSpinner = document.createElement('div');
    loadingSpinner.className = 'loading-spinner-overlay';
    loadingSpinner.innerHTML = `
      <div class="spinner-content">
        <div class="spinner-ring"></div>
        <p class="spinner-text">Processing...</p>
      </div>
    `;
    document.body.appendChild(loadingSpinner);
  };

  // Scroll to Top Button
  let scrollBtn = null;
  const createScrollToTop = () => {
    if (scrollBtn) return;
    scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
    `;
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
      } else {
        scrollBtn.classList.remove('show');
      }
    });

    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return {
    /**
     * Set up common UI shell (sidebar, header, dark mode theme)
     */
    init: (config = {}) => {
      const { activePage = 'home', pageTitle = 'Dashboard', breadcrumbs = [] } = config;

      // 1. Theme initialization (run immediately to avoid styling flash)
      const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
      document.documentElement.setAttribute('data-theme', savedTheme);

      // 2. Inject Sidebar & Header if containers exist
      const sidebarContainer = document.getElementById('sidebar-container');
      if (sidebarContainer) {
        sidebarContainer.innerHTML = getSidebarTemplate(activePage);
      }

      const headerContainer = document.getElementById('header-container');
      if (headerContainer) {
        headerContainer.innerHTML = getHeaderTemplate(pageTitle, breadcrumbs);
        UI.updateTopTotalCounter();
      }

      // 3. Set up event handlers
      // Sidebar Mobile Toggle
      const mobileToggleBtn = document.getElementById('mobile-sidebar-toggle');
      if (mobileToggleBtn && sidebarContainer) {
        mobileToggleBtn.addEventListener('click', () => {
          sidebarContainer.classList.toggle('open');
        });

        // Close sidebar when clicking outside of it on mobile
        document.addEventListener('click', (e) => {
          if (!sidebarContainer.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
            sidebarContainer.classList.remove('open');
          }
        });
      }

      // Theme toggle buttons (there might be multiple, e.g., in sidebar or settings)
      const themeBtns = document.querySelectorAll('#sidebar-theme-toggle, .theme-toggle-btn');
      themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          UI.toggleDarkMode();
        });
      });

      // 4. Initialize dynamic utilities
      createToastContainer();
      createModalContainer();
      createSpinner();
      createScrollToTop();
      UI.startClock();
      UI.setupKeyboardShortcuts();
    },

    /**
     * Start the system header clock
     */
    startClock: () => {
      const clockEl = document.getElementById('system-clock');
      if (!clockEl) return;
      const updateClock = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
      };
      updateClock();
      setInterval(updateClock, 1000);
    },

    /**
     * Update the total count badge in the header
     */
    updateTopTotalCounter: () => {
      const valEl = document.getElementById('top-total-val');
      if (!valEl) return;
      if (window.Storage) {
        const students = Storage.getAllStudents();
        valEl.textContent = students.length;
      }
    },

    /**
     * Toggle dark mode and save preference
     */
    toggleDarkMode: () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem(THEME_KEY, newTheme);
      
      UI.showToast(`Theme changed to ${newTheme} mode!`, 'info');
      
      // Dispatch custom theme changed event for components (like Canvas charts) to redraw
      window.dispatchEvent(new Event('themechanged'));
    },

    /**
     * Display a beautiful toast notification
     */
    showToast: (message, type = 'success') => {
      createToastContainer();
      const toast = document.createElement('div');
      toast.className = `toast toast-${type}`;
      
      let iconSvg = '';
      if (type === 'success') {
        iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      } else if (type === 'error') {
        iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
      } else if (type === 'info') {
        iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
      } else if (type === 'warning') {
        iconSvg = `<svg class="toast-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
      }

      toast.innerHTML = `
        ${iconSvg}
        <span class="toast-message">${message}</span>
        <button class="toast-close-btn">&times;</button>
      `;

      toastContainer.appendChild(toast);

      // Trigger animation frame for CSS slide-in
      setTimeout(() => toast.classList.add('show'), 10);

      const closeToast = () => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove());
      };

      toast.querySelector('.toast-close-btn').addEventListener('click', closeToast);

      // Auto-remove after 4 seconds
      setTimeout(closeToast, 4000);
    },

    /**
     * Show custom confirmation modal popup
     */
    showConfirmModal: (options = {}) => {
      const {
        title = 'Confirmation',
        message = 'Are you sure you want to perform this action?',
        confirmText = 'Yes, Proceed',
        cancelText = 'Cancel',
        onConfirm = () => {},
        onCancel = () => {}
      } = options;

      createModalContainer();

      modalContainer.innerHTML = `
        <div class="modal-card">
          <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close">&times;</button>
          </div>
          <div class="modal-body">
            <p>${message}</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary btn-modal-cancel">${cancelText}</button>
            <button class="btn btn-danger btn-modal-confirm">${confirmText}</button>
          </div>
        </div>
      `;

      modalContainer.classList.add('show');

      const closeModal = () => {
        modalContainer.classList.remove('show');
      };

      modalContainer.querySelector('.modal-close').addEventListener('click', () => {
        closeModal();
        onCancel();
      });

      modalContainer.querySelector('.btn-modal-cancel').addEventListener('click', () => {
        closeModal();
        onCancel();
      });

      modalContainer.querySelector('.btn-modal-confirm').addEventListener('click', () => {
        closeModal();
        onConfirm();
      });

      // Escape key to close modal
      const handleEsc = (e) => {
        if (e.key === 'Escape') {
          closeModal();
          onCancel();
          document.removeEventListener('keydown', handleEsc);
        }
      };
      document.addEventListener('keydown', handleEsc);
    },

    /**
     * Show custom student profile popup modal
     */
    showStudentProfilePopup: (student) => {
      createModalContainer();

      const imageSrc = student.photoUrl || 'images/avatar.png';
      const formattedDOB = student.dob ? new Date(student.dob).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';
      const formattedAdded = student.addedDate ? new Date(student.addedDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'N/A';

      modalContainer.innerHTML = `
        <div class="modal-card student-profile-card">
          <div class="modal-header">
            <h3 class="modal-title">Student Profile Details</h3>
            <button class="modal-close">&times;</button>
          </div>
          <div class="modal-body profile-modal-grid">
            <div class="profile-avatar-section">
              <img src="${imageSrc}" alt="${student.name}" class="profile-large-avatar" onerror="this.src='images/avatar.png'">
              <div class="profile-badge-id">${student.id}</div>
              <button class="btn btn-primary btn-sm btn-generate-card" style="margin-top:15px; width:100%;">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 5px;"><rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect><line x1="7" y1="8" x2="17" y2="8"></line><line x1="7" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="13" y2="16"></line></svg>
                Generate ID Card
              </button>
            </div>
            <div class="profile-details-section">
              <h2 class="profile-student-name">${student.name}</h2>
              <p class="profile-student-meta">${student.course} | Department of ${student.department}</p>
              
              <div class="info-grid">
                <div class="info-row"><strong>Academic Year:</strong> <span>${student.year} Year</span></div>
                <div class="info-row"><strong>Email:</strong> <span>${student.email}</span></div>
                <div class="info-row"><strong>Phone:</strong> <span>${student.phone}</span></div>
                <div class="info-row"><strong>Gender:</strong> <span>${student.gender}</span></div>
                <div class="info-row"><strong>Date of Birth:</strong> <span>${formattedDOB}</span></div>
                <div class="info-row"><strong>Registered:</strong> <span>${formattedAdded}</span></div>
                <div class="info-row full-width"><strong>Address:</strong> <p>${student.address}</p></div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <a href="edit-student.html?id=${student.id}" class="btn btn-primary">Edit Profile</a>
            <button class="btn btn-secondary btn-modal-close">Close</button>
          </div>
        </div>
      `;

      modalContainer.classList.add('show');

      const closeModal = () => {
        modalContainer.classList.remove('show');
      };

      modalContainer.querySelector('.modal-close').addEventListener('click', closeModal);
      modalContainer.querySelector('.btn-modal-close').addEventListener('click', closeModal);
      
      modalContainer.querySelector('.btn-generate-card').addEventListener('click', () => {
        UI.showStudentCard(student);
      });
    },

    /**
     * Show beautiful dynamic student card
     */
    showStudentCard: (student) => {
      // Create a specific modal card container
      const cardBackdrop = document.createElement('div');
      cardBackdrop.className = 'modal-backdrop show';
      cardBackdrop.id = 'id-card-backdrop';
      document.body.appendChild(cardBackdrop);

      const avatarSrc = student.photoUrl || 'images/avatar.png';

      cardBackdrop.innerHTML = `
        <div class="modal-card id-card-modal-container">
          <div class="modal-header">
            <h3 class="modal-title">Student Identity Card</h3>
            <button class="modal-close id-card-close">&times;</button>
          </div>
          <div class="modal-body" style="display:flex; justify-content:center; align-items:center; padding: 30px 20px;">
            
            <!-- Student ID Card Layout -->
            <div class="id-card-element" id="id-card-printable">
              <div class="id-card-header">
                <img src="images/logo.png" alt="University Logo" class="id-card-logo">
                <div class="id-card-university">EDUSPHERE UNIVERSITY</div>
              </div>
              <div class="id-card-body">
                <img src="${avatarSrc}" alt="${student.name}" class="id-card-photo" onerror="this.src='images/avatar.png'">
                <h3 class="id-card-name">${student.name}</h3>
                <div class="id-card-id">${student.id}</div>
                <div class="id-card-divider"></div>
                <div class="id-card-details">
                  <div><strong>DEPT:</strong> <span>${student.department}</span></div>
                  <div><strong>COURSE:</strong> <span>${student.course}</span></div>
                  <div><strong>YEAR:</strong> <span>${student.year} Year</span></div>
                  <div><strong>PHONE:</strong> <span>${student.phone}</span></div>
                </div>
              </div>
              <div class="id-card-footer">
                <span>ACADEMIC YEAR: 2026-2027</span>
              </div>
            </div>
            
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="btn-print-id-card">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 5px;"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
              Print Card
            </button>
            <button class="btn btn-secondary id-card-close-btn">Close</button>
          </div>
        </div>
      `;

      const removeCard = () => {
        cardBackdrop.remove();
      };

      cardBackdrop.querySelector('.id-card-close').addEventListener('click', removeCard);
      cardBackdrop.querySelector('.id-card-close-btn').addEventListener('click', removeCard);
      
      cardBackdrop.querySelector('#btn-print-id-card').addEventListener('click', () => {
        const cardContent = document.getElementById('id-card-printable').outerHTML;
        const styleContent = `
          <style>
            body { font-family: 'Outfit', 'Inter', sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #fff; }
            .id-card-element {
              width: 320px; height: 480px; border-radius: 15px; border: 1px solid #e2e8f0;
              box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); background: #ffffff;
              overflow: hidden; display: flex; flex-direction: column; font-family: sans-serif;
            }
            .id-card-header {
              background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
              color: white; padding: 15px; text-align: center; display: flex; align-items: center; gap: 10px; justify-content: center;
            }
            .id-card-logo { width: 30px; height: 30px; object-fit: contain; }
            .id-card-university { font-size: 13px; font-weight: 800; letter-spacing: 1px; }
            .id-card-body { padding: 20px; display: flex; flex-direction: column; align-items: center; flex-grow: 1; }
            .id-card-photo { width: 110px; height: 110px; border-radius: 50%; border: 3px solid #3b82f6; object-fit: cover; margin-bottom: 12px; }
            .id-card-name { font-size: 18px; margin: 0 0 5px 0; color: #1e293b; font-weight: 700; text-align: center; }
            .id-card-id { background: #eff6ff; color: #1d4ed8; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; margin-bottom: 15px; }
            .id-card-divider { width: 100%; height: 1px; background: #e2e8f0; margin-bottom: 15px; }
            .id-card-details { width: 100%; display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 15px; font-size: 11px; }
            .id-card-details div { display: flex; flex-direction: column; }
            .id-card-details strong { color: #64748b; margin-bottom: 2px; }
            .id-card-details span { color: #334155; font-weight: 600; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }
            .id-card-footer { background: #f8fafc; text-align: center; padding: 10px; font-size: 10px; font-weight: 700; color: #64748b; border-top: 1px solid #e2e8f0; }
            @media print {
              body { background: none; }
              .id-card-element { box-shadow: none; border: 1px solid #000; page-break-inside: avoid; }
            }
          </style>
        `;

        const printWin = window.open('', '_blank', 'width=500,height=600');
        printWin.document.write(`
          <html>
            <head>
              <title>Print ID Card - ${student.name}</title>
              ${styleContent}
            </head>
            <body>
              ${cardContent}
              <script>
                window.onload = function() {
                  window.print();
                  setTimeout(function() { window.close(); }, 500);
                }
              </script>
            </body>
          </html>
        `);
        printWin.document.close();
      });
    },

    /**
     * Show loading overlay spinner
     */
    showSpinner: () => {
      createSpinner();
      loadingSpinner.classList.add('show');
    },

    /**
     * Hide loading overlay spinner
     */
    hideSpinner: () => {
      if (loadingSpinner) {
        loadingSpinner.classList.remove('show');
      }
    },

    /**
     * Handle Keyboard Shortcuts
     */
    setupKeyboardShortcuts: () => {
      document.addEventListener('keydown', (e) => {
        // Must use Alt key combinations
        if (e.altKey && !e.ctrlKey && !e.shiftKey) {
          const key = e.key.toUpperCase();
          switch(key) {
            case 'H':
              e.preventDefault();
              window.location.href = 'index.html';
              break;
            case 'D':
              e.preventDefault();
              window.location.href = 'dashboard.html';
              break;
            case 'S':
              e.preventDefault();
              window.location.href = 'students.html';
              break;
            case 'A':
              e.preventDefault();
              window.location.href = 'add-student.html';
              break;
            case 'L':
              e.preventDefault();
              UI.toggleDarkMode();
              break;
            case 'F':
              e.preventDefault();
              const searchInput = document.getElementById('search-input');
              if (searchInput) {
                searchInput.focus();
                UI.showToast("Search field focused", "info");
              }
              break;
          }
        }
      });
    }
  };
})();
