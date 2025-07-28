export const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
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

