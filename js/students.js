/**
 * Students Directory Module - Coordinates student listing, pagination, sorting, search, filtering, and exports.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Only execute if on students page
  if (!document.getElementById('students-wrapper')) return;

  // Directory State
  let state = {
    students: [],
    filteredStudents: [],
    currentPage: 1,
    itemsPerPage: 10,
    sortBy: 'addedDate',
    sortDir: 'desc',
    query: '',
    filters: {
      department: '',
      course: '',
      year: '',
      gender: ''
    }
  };

  // Cache elements
  const tbody = document.getElementById('students-tbody');
  const searchInput = document.getElementById('search-input');
  const filterDept = document.getElementById('filter-dept');
  const filterCourse = document.getElementById('filter-course');
  const filterYear = document.getElementById('filter-year');
  const filterGender = document.getElementById('filter-gender');
  const btnPrevPage = document.getElementById('btn-prev-page');
  const btnNextPage = document.getElementById('btn-next-page');
  const pageIndicator = document.getElementById('page-indicator');
  const rowsCountEl = document.getElementById('total-rows-showing');
  const fileImportInput = document.getElementById('file-import-input');

  /**
   * Initializes the students table page
   */
  const initStudentsPage = () => {
    // 1. Fetch data
    loadStudentsData();

    // 2. Set up event listeners for filters & search
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      state.currentPage = 1;
      applyFiltersAndRender();
    });

    [filterDept, filterCourse, filterYear, filterGender].forEach(el => {
      el.addEventListener('change', () => {
        state.filters.department = filterDept.value;
        state.filters.course = filterCourse.value;
        state.filters.year = filterYear.value;
        state.filters.gender = filterGender.value;
        state.currentPage = 1;
        applyFiltersAndRender();
      });
    });

    // 3. Set up Sorting Event Listeners on Table Headers
    const headers = document.querySelectorAll('th.sortable');
    headers.forEach(th => {
      th.addEventListener('click', () => {
        const column = th.getAttribute('data-sort');
        if (state.sortBy === column) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortBy = column;
          state.sortDir = 'asc';
        }

        // Update active header styling
        headers.forEach(h => h.classList.remove('sorted-asc', 'sorted-desc'));
        th.classList.add(state.sortDir === 'asc' ? 'sorted-asc' : 'sorted-desc');

        applyFiltersAndRender();
      });
    });

    // 4. Pagination Controls
    btnPrevPage.addEventListener('click', () => {
      if (state.currentPage > 1) {
        state.currentPage--;
        renderTable();
      }
    });

    btnNextPage.addEventListener('click', () => {
      const maxPage = Math.ceil(state.filteredStudents.length / state.itemsPerPage);
      if (state.currentPage < maxPage) {
        state.currentPage++;
        renderTable();
      }
    });

    // 5. Trigger import input when clicking import btn
    const btnImport = document.getElementById('btn-import-json');
    if (btnImport && fileImportInput) {
      btnImport.addEventListener('click', () => fileImportInput.click());
      fileImportInput.addEventListener('change', handleImportJSON);
    }

    // 6. Hook export and print actions
    document.getElementById('btn-export-csv')?.addEventListener('click', exportCSV);
    document.getElementById('btn-export-json')?.addEventListener('click', exportJSON);
    document.getElementById('btn-print-list')?.addEventListener('click', printList);
    document.getElementById('btn-clear-db')?.addEventListener('click', clearDatabase);

    // Initial render
    applyFiltersAndRender();
  };

  /**
   * Load students from Local Storage
   */
  const loadStudentsData = () => {
    state.students = Storage.getAllStudents();
  };

  /**
   * Filters, sorts, and renders the students table
   */
  const applyFiltersAndRender = () => {
    // Process search/filters using SearchFilter module
    state.filteredStudents = SearchFilter.process(state.students, {
      query: state.query,
      filters: state.filters,
      sortBy: state.sortBy,
      sortDir: state.sortDir
    });

    renderTable();
  };

  /**
   * Renders rows in the table body for the current page slice
   */
  const renderTable = () => {
    tbody.innerHTML = '';
    
    const totalCount = state.filteredStudents.length;
    const maxPage = Math.ceil(totalCount / state.itemsPerPage) || 1;

    // Boundary check for current page
    if (state.currentPage > maxPage) {
      state.currentPage = maxPage;
    }

    // Pagination slice
    const startIndex = (state.currentPage - 1) * state.itemsPerPage;
    const endIndex = Math.min(startIndex + state.itemsPerPage, totalCount);
    const currentPageStudents = state.filteredStudents.slice(startIndex, endIndex);

    // Update Pagination indicators
    pageIndicator.textContent = `Page ${state.currentPage} of ${maxPage}`;
    btnPrevPage.disabled = state.currentPage === 1;
    btnNextPage.disabled = state.currentPage === maxPage;
    rowsCountEl.textContent = `Showing ${totalCount > 0 ? startIndex + 1 : 0} to ${endIndex} of ${totalCount} students`;

    if (totalCount === 0) {
      tbody.innerHTML = `
        <tr class="empty-state-row">
          <td colspan="10">
            <div class="table-empty-state">
              <svg class="empty-icon" viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
              <h3>No Students Found</h3>
              <p>Try resetting filters or adding a new student record.</p>
              <a href="add-student.html" class="btn btn-primary btn-sm" style="margin-top:10px;">Add Student</a>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    currentPageStudents.forEach(s => {
      const avatarSrc = s.photoUrl || 'images/avatar.png';
      const tr = document.createElement('tr');
      tr.className = 'student-row';
      tr.innerHTML = `
        <td><strong>${s.id}</strong></td>
        <td><img src="${avatarSrc}" alt="${s.name}" class="avatar-table" onerror="this.src='images/avatar.png'"></td>
        <td>
          <div class="name-block">
            <span class="student-name-bold">${s.name}</span>
            <span class="gender-subtext">${s.gender}</span>
          </div>
        </td>
        <td><a href="mailto:${s.email}" class="table-link">${s.email}</a></td>
        <td>${s.phone}</td>
        <td>${s.course}</td>
        <td><span class="badge-dept">${s.department}</span></td>
        <td>${s.year} Yr</td>
        <td>
          <div class="table-actions">
            <button class="btn-action btn-action-view" title="View Profile" data-id="${s.id}">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </button>
            <a href="edit-student.html?id=${s.id}" class="btn-action btn-action-edit" title="Edit Student">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </a>
            <button class="btn-action btn-action-delete" title="Delete Record" data-id="${s.id}">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            </button>
          </div>
        </td>
      `;

      // Event bindings
      tr.querySelector('.btn-action-view').addEventListener('click', () => {
        UI.showStudentProfilePopup(s);
      });

      tr.querySelector('.btn-action-delete').addEventListener('click', () => {
        triggerDeleteConfirmation(s.id, s.name);
      });

      tbody.appendChild(tr);
    });
  };

  /**
   * Action: Confirmation Modal before Deleting Student
   */
  const triggerDeleteConfirmation = (id, name) => {
    UI.showConfirmModal({
      title: 'Confirm Record Deletion',
      message: `Are you sure you want to permanently delete the profile of student <strong>${name}</strong> (${id})? This action cannot be undone.`,
      confirmText: 'Delete Record',
      cancelText: 'Cancel',
      onConfirm: () => {
        UI.showSpinner();
        setTimeout(() => {
          const success = Storage.deleteStudent(id);
          UI.hideSpinner();
          if (success) {
            UI.showToast(`Deleted ${name}'s records successfully.`, 'success');
            loadStudentsData();
            applyFiltersAndRender();
            UI.updateTopTotalCounter();
          } else {
            UI.showToast(`Failed to delete record. Student not found.`, 'error');
          }
        }, 600);
      }
    });
  };

  /**
   * Action: CSV Database Export
   */
  const exportCSV = () => {
    if (state.filteredStudents.length === 0) {
      UI.showToast("No student records available to export.", "warning");
      return;
    }

    const headers = ["Student ID", "Name", "Email", "Phone", "Course", "Department", "Academic Year", "Gender", "Date of Birth", "Address", "Registered Date"];
    const rows = state.filteredStudents.map(s => [
      s.id,
      `"${s.name.replace(/"/g, '""')}"`,
      s.email,
      s.phone,
      `"${s.course.replace(/"/g, '""')}"`,
      s.department,
      s.year,
      s.gender,
      s.dob,
      `"${(s.address || '').replace(/"/g, '""')}"`,
      s.addedDate
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Students_Export_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    UI.showToast("Student database successfully exported to CSV.", "success");
  };

  /**
   * Action: JSON Database Export
   */
  const exportJSON = () => {
    const jsonStr = Storage.exportJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Students_DB_Backup_${new Date().toISOString().slice(0, 10)}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    UI.showToast("Database backup downloaded as JSON.", "success");
  };

  /**
   * Action: JSON Database Import
   */
  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        UI.showSpinner();
        const importedCount = Storage.importJSON(event.target.result);
        
        setTimeout(() => {
          UI.hideSpinner();
          UI.showToast(`Imported database successfully! Merged ${importedCount} student accounts.`, 'success');
          loadStudentsData();
          applyFiltersAndRender();
          UI.updateTopTotalCounter();
        }, 800);
      } catch (err) {
        UI.hideSpinner();
        UI.showToast(err.message, 'error');
      }
    };
    reader.readAsText(file);
    // Clear input
    fileImportInput.value = '';
  };

  /**
   * Action: Printing Student Table
   */
  const printList = () => {
    if (state.filteredStudents.length === 0) {
      UI.showToast("No data to print.", "warning");
      return;
    }

    const rowsHTML = state.filteredStudents.map((s, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${s.id}</strong></td>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td>${s.phone}</td>
        <td>${s.course}</td>
        <td>${s.department}</td>
        <td>${s.year} Yr</td>
        <td>${s.gender}</td>
      </tr>
    `).join('');

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Student Directory - Print View</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; color: #333; }
            h1 { text-align: center; color: #1e3a8a; margin-bottom: 5px; }
            p.meta { text-align: center; color: #666; font-size: 14px; margin-bottom: 30px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid #ddd; padding: 10px 8px; text-align: left; font-size: 12px; }
            th { background-color: #f1f5f9; color: #1e3a8a; font-weight: bold; }
            tr:nth-child(even) { background-color: #f8fafc; }
            @media print {
              button { display: none; }
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <h1>EduSphere University</h1>
          <p class="meta">Student Management System Directory | Report Generated On: ${new Date().toLocaleString()}</p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Email Address</th>
                <th>Phone Number</th>
                <th>Course Module</th>
                <th>Department</th>
                <th>Academic Yr</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  /**
   * Action: Wipes Database & Seeds Initial Data
   */
  const clearDatabase = () => {
    UI.showConfirmModal({
      title: 'DANGER: Clear System Database',
      message: 'This will completely wipe all student accounts from browser Local Storage and reload the factory default seed students. Are you absolutely sure?',
      confirmText: 'Yes, Wipe Database',
      cancelText: 'Cancel',
      onConfirm: () => {
        UI.showSpinner();
        setTimeout(() => {
          state.students = Storage.clearAll();
          UI.hideSpinner();
          UI.showToast("Database successfully wiped and reset to seed profiles.", "success");
          applyFiltersAndRender();
          UI.updateTopTotalCounter();
        }, 700);
      }
    });
  };

  // Init Trigger
  initStudentsPage();
});
