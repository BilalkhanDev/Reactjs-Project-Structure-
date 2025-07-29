
import { toSentenceCase } from 'utils'
import { Badge } from './badge'
import { getStatusColor } from '../../../constant'


export const  StatusBadge=({ action })=> {

    return (
        <Badge color={getStatusColor(action)}>
            {toSentenceCase(action)}
        </Badge>
    )
}
