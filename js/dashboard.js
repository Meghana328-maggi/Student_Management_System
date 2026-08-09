/**
 * Dashboard Module - Drives analytics, stats, and canvas charts.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Only execute if on dashboard page
  if (!document.getElementById('dashboard-wrapper')) return;

  const initDashboard = () => {
    const students = Storage.getAllStudents();
    
    // 1. Calculate Statistics
    const totalStudents = students.length;
    
    // Departments
    const deptCounts = {};
    // Courses
    const courseCounts = {};
    // Years
    const yearCounts = { '1st': 0, '2nd': 0, '3rd': 0, '4th': 0 };

    students.forEach(s => {
      // Dept
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
      // Course
      courseCounts[s.course] = (courseCounts[s.course] || 0) + 1;
      // Year
      if (yearCounts[s.year] !== undefined) {
        yearCounts[s.year]++;
      } else {
        // Fallback for custom year values
        yearCounts[s.year] = (yearCounts[s.year] || 0) + 1;
      }
    });

    const uniqueDeptsCount = Object.keys(deptCounts).length;
    const uniqueCoursesCount = Object.keys(courseCounts).length;

    // 2. Animate Stats Counters
    animateValue("stat-total-students", 0, totalStudents, 1200);
    animateValue("stat-departments", 0, uniqueDeptsCount, 1200);
    animateValue("stat-courses", 0, uniqueCoursesCount, 1200);
    animateValue("stat-active-years", 0, 4, 1200); // 1st, 2nd, 3rd, 4th

    // 3. Render Charts
    renderDeptPieChart(deptCounts);
    renderYearBarChart(yearCounts);

    // 4. Render Recent Students List
    renderRecentStudentsList(students);
  };

  /**
   * Animates a numerical counter from start to end
   */
  const animateValue = (id, start, end, duration) => {
    const obj = document.getElementById(id);
    if (!obj) return;
    if (end === 0) {
      obj.textContent = "0";
      return;
    }
    const range = end - start;
    let current = start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    
    const timer = setInterval(() => {
      current += increment;
      obj.textContent = current;
      if (current == end) {
        clearInterval(timer);
      }
    }, Math.max(stepTime, 20));
  };

  /**
   * Renders Pie Chart using Pure HTML5 Canvas
   */
  const renderDeptPieChart = (deptCounts) => {
    const canvas = document.getElementById('deptPieChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    // Handle resizing / high DPI displays
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const radius = Math.min(width, height) * 0.35;
    const centerX = width * 0.35;
    const centerY = height * 0.5;

    // Data Preparation
    const labels = Object.keys(deptCounts);
    const data = Object.values(deptCounts);
    const total = data.reduce((sum, val) => sum + val, 0);

    ctx.clearRect(0, 0, width, height);

    if (total === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No data available', width / 2, height / 2);
      return;
    }

    // Color Palette
    const colors = [
      '#3b82f6', // Engineering - primary blue
      '#10b981', // Management - emerald
      '#f59e0b', // Humanities - amber
      '#8b5cf6', // Social Sciences - purple
      '#ec4899', // Sciences - pink
      '#6366f1'  // Others - indigo
    ];

    let startAngle = 0;
    
    // Clear check
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textThemeColor = isDark ? '#f8fafc' : '#1e293b';

    labels.forEach((label, index) => {
      const value = data[index];
      const sliceAngle = (value / total) * 2 * Math.PI;
      const color = colors[index % colors.length];

      // Draw Slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();

      // Draw Slice borders
      ctx.strokeStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Add label legend on the right side
      const legendX = width * 0.72;
      const legendY = (height * 0.2) + (index * 25);

      ctx.fillStyle = color;
      ctx.fillRect(legendX, legendY - 10, 14, 14);

      ctx.fillStyle = textThemeColor;
      ctx.font = '12px Outfit, sans-serif';
      ctx.textAlign = 'left';
      const percentage = ((value / total) * 100).toFixed(0);
      ctx.fillText(`${label} (${percentage}%)`, legendX + 22, legendY);

      startAngle += sliceAngle;
    });
  };

  /**
   * Renders Bar Chart using Pure HTML5 Canvas
   */
  const renderYearBarChart = (yearCounts) => {
    const canvas = document.getElementById('yearBarChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // Handle high DPI
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    const labels = Object.keys(yearCounts).map(y => `${y} Yr`);
    const data = Object.values(yearCounts);
    const maxVal = Math.max(...data, 1); // Avoid division by zero, min scale of 1
    const total = data.reduce((sum, val) => sum + val, 0);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#94a3b8' : '#64748b';
    const textThemeColor = isDark ? '#f8fafc' : '#1e293b';
    const gridColor = isDark ? '#334155' : '#e2e8f0';

    if (total === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('No data available', width / 2, height / 2);
      return;
    }

    // Chart dimensions
    const chartHeight = height * 0.7;
    const chartWidth = width * 0.85;
    const originX = width * 0.1;
    const originY = height * 0.8;

    // Draw Grid Lines (Y axis reference lines)
    const gridLinesCount = 4;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.font = '10px Outfit, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'right';

    for (let i = 0; i <= gridLinesCount; i++) {
      const y = originY - (i / gridLinesCount) * chartHeight;
      const refVal = Math.round((i / gridLinesCount) * maxVal);
      
      // Line
      ctx.beginPath();
      ctx.moveTo(originX, y);
      ctx.lineTo(originX + chartWidth, y);
      ctx.stroke();

      // Axis label
      ctx.fillText(refVal, originX - 10, y + 3);
    }

    // Draw Bars
    const barCount = labels.length;
    const spacing = chartWidth / (barCount * 1.5 + 1);
    const barWidth = spacing * 1.5;

    labels.forEach((label, index) => {
      const value = data[index];
      const barHeight = (value / maxVal) * chartHeight;
      
      const x = originX + spacing + index * (barWidth + spacing);
      const y = originY - barHeight;

      // Create a gradient for the bar
      const gradient = ctx.createLinearGradient(x, y, x, originY);
      gradient.addColorStop(0, '#3b82f6'); // bright blue
      gradient.addColorStop(1, '#1d4ed8'); // dark blue

      // Draw Bar
      ctx.fillStyle = gradient;
      // Rounded bar top
      const radius = Math.min(5, barHeight);
      ctx.beginPath();
      ctx.moveTo(x, originY);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.lineTo(x + barWidth - radius, y);
      ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
      ctx.lineTo(x + barWidth, originY);
      ctx.closePath();
      ctx.fill();

      // Draw Value Above Bar
      ctx.fillStyle = textThemeColor;
      ctx.font = 'bold 11px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(value, x + barWidth / 2, y - 6);

      // Draw X axis label
      ctx.fillStyle = textColor;
      ctx.font = '11px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + barWidth / 2, originY + 18);
    });

    // Draw base line
    ctx.strokeStyle = textThemeColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(originX + chartWidth, originY);
    ctx.stroke();
  };

  /**
   * Fills the recent students list on the dashboard
   */
  const renderRecentStudentsList = (students) => {
    const listContainer = document.getElementById('recent-students-tbody');
    if (!listContainer) return;

    // Get last 5 added students
    const sortedRecent = [...students]
      .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
      .slice(0, 5);

    listContainer.innerHTML = '';

    if (sortedRecent.length === 0) {
      listContainer.innerHTML = `
        <tr>
          <td colspan="5" style="text-align: center; color: #64748b; padding: 25px;">
            No students registered yet. <a href="add-student.html" class="link-btn">Add Student</a>
          </td>
        </tr>
      `;
      return;
    }

    sortedRecent.forEach(s => {
      const avatarSrc = s.photoUrl || 'images/avatar.png';
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="student-cell">
            <img src="${avatarSrc}" alt="${s.name}" class="avatar-table" onerror="this.src='images/avatar.png'">
            <div class="student-cell-info">
              <span class="student-cell-name">${s.name}</span>
              <span class="student-cell-id">${s.id}</span>
            </div>
          </div>
        </td>
        <td><span class="badge-dept">${s.department}</span></td>
        <td><span class="text-semibold">${s.course}</span></td>
        <td>${s.year} Year</td>
        <td>
          <button class="btn-action-view" data-id="${s.id}" title="Quick View">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
          </button>
        </td>
      `;

      // Set up click on quick view button
      tr.querySelector('.btn-action-view').addEventListener('click', () => {
        UI.showStudentProfilePopup(s);
      });

      listContainer.appendChild(tr);
    });
  };

  // Re-draw charts when theme toggle is clicked
  window.addEventListener('themechanged', () => {
    const students = Storage.getAllStudents();
    const deptCounts = {};
    const yearCounts = { '1st': 0, '2nd': 0, '3rd': 0, '4th': 0 };

    students.forEach(s => {
      deptCounts[s.department] = (deptCounts[s.department] || 0) + 1;
      if (yearCounts[s.year] !== undefined) {
        yearCounts[s.year]++;
      }
    });

    renderDeptPieChart(deptCounts);
    renderYearBarChart(yearCounts);
  });

  // Run Dashboard Init
  initDashboard();
});
