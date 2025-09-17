import { injectApiService, TApiService } from '@/shared/utils/api';
import { API } from '../model/consts';

export class PlansDefectEndPoints {
  private _apiService: TApiService;

  public constructor() {
    this._apiService = injectApiService();
  }

  public async fetchDefects(floorId: number): Promise<any> {
    try {
      const { data } = await this._apiService.get(API.GET_DEFECTS(floorId));
      return data || [];
    } catch (error) {
      console.error('Error fetching defects:', error);
      return [];
    }
  }
}
