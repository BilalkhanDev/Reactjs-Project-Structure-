export const getStatusColor = (status) => {
const statusStr = String(status || '').toLowerCase();
    switch (statusStr) {
        case 'active':
        return 'green'
        case 'inactive':
        return 'red'
        case 'archived':
        return 'gray'
        default:
        return 'zinc'
    } 
  }

