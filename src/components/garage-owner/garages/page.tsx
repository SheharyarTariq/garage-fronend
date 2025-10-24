import React from 'react'
import PostGarage from '../../common/post-garage';
import { GaragesProps } from '../types';

const Garages: React.FC<GaragesProps> = ({ garageToEdit}) => {
  return <PostGarage garageToEdit={garageToEdit} />
}

export default Garages;