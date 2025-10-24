import PostVehicle from '@/components/common/post-vehicle'
import { VehicleProps } from '@/components/common/types'
import React from 'react'

interface VehicleFormProps{
  vehicleData: VehicleProps;
  isGarage?: boolean;
}

const VehicleForm:React.FC<VehicleFormProps> = ({isGarage=false, vehicleData}) => {
  return <PostVehicle isGarage={isGarage} vehicleData={vehicleData}/>
}

export default VehicleForm;