import { addData, updateData } from '../features/data/dataThunk';
import { fetchActiveFarms } from '../features/farms/farmsThunk';
import { fetchRegions } from '../features/regions/regionsThunk';

export const actions = {
  addData,
  updateData,
  fetchActiveFarms,
  fetchRegions,
};
