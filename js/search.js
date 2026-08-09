/**
 * Search Module - Handles filtering, querying, and sorting of student lists.
 */
const SearchFilter = (() => {
  return {
    /**
     * Filters and sorts a student list based on parameters
     * @param {Array} students List of students to process
     * @param {Object} options Config including query, filters, sortBy, and sortDir
     * @returns {Array} Processed student list
     */
    process: (students, options = {}) => {
      const {
        query = '',
        filters = {},
        sortBy = 'name',
        sortDir = 'asc'
      } = options;

      let result = [...students];

      // 1. Apply Search Query (matches id, name, dept, course, email, phone)
      if (query.trim() !== '') {
        const q = query.toLowerCase().trim();
        result = result.filter(s => {
          return (
            (s.id && s.id.toLowerCase().includes(q)) ||
            (s.name && s.name.toLowerCase().includes(q)) ||
            (s.email && s.email.toLowerCase().includes(q)) ||
            (s.phone && s.phone.includes(q)) ||
            (s.course && s.course.toLowerCase().includes(q)) ||
            (s.department && s.department.toLowerCase().includes(q))
          );
        });
      }

      // 2. Apply Filters (Department, Course, Year, Gender)
      if (filters) {
        Object.keys(filters).forEach(key => {
          const filterVal = filters[key];
          if (filterVal && filterVal !== '') {
            result = result.filter(s => {
              if (!s[key]) return false;
              // Case insensitive match for safety
              return s[key].toString().toLowerCase() === filterVal.toString().toLowerCase();
            });
          }
        });
      }

      // 3. Apply Sorting
      if (sortBy) {
        result.sort((a, b) => {
          let valA = a[sortBy] ? a[sortBy].toString().toLowerCase() : '';
          let valB = b[sortBy] ? b[sortBy].toString().toLowerCase() : '';

          // If numeric values (like ID or dates or custom numbers) we can compare
          if (sortBy === 'addedDate') {
            valA = new Date(a[sortBy] || 0);
            valB = new Date(b[sortBy] || 0);
          }

          if (valA < valB) return sortDir === 'asc' ? -1 : 1;
          if (valA > valB) return sortDir === 'asc' ? 1 : -1;
          return 0;
        });
      }

      return result;
    }
  };
})();
