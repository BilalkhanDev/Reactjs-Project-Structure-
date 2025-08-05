export const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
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

