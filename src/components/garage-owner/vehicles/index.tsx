import PostVehicle from '@/components/common/post-vehicle'
import { VehicleProps } from '@/components/common/types'
import React from 'react'

interface VehicleFormProps{
  vehicleData: VehicleProps
}

const VehicleForm:React.FC<VehicleFormProps> = ({vehicleData}) => {
  return <PostVehicle vehicleData={vehicleData}/>
}

export default VehicleForm;