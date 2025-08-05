export const getStatusColor = (status) => {
const statusStr = String(status || '').toLowerCase();
    switch (statusStr) {
        case 'active':
        return 'lime'
        case 'inactive':
        return 'yellow'
        case 'archived':
        return 'gray'
        default:
        return 'zinc'
    } 
  }

