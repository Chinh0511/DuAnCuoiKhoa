import { useParams } from 'react-router-dom'
import RoomResults from '../components/RoomList/RoomResults'

const RoomList = () => {
  const { locationId } = useParams()
  return <RoomResults key={locationId} locationId={Number(locationId)} />
}

export default RoomList
