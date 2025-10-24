import React from 'react'
import PostVehicle from '@/components/common/post-vehicle'
import { VehicleProps } from '@/components/common/types'

interface VehicleFormProps{
  vehicleData: VehicleProps
}

const VehicleUpdate:React.FC<VehicleFormProps> = ({vehicleData}) => {
  return <PostVehicle isAdmin={true} vehicleData={vehicleData}/>
}

export default VehicleUpdate
