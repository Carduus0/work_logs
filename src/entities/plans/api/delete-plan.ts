import { injectApiService, TApiService } from '@/shared/utils/api';
import { API } from '../model/consts';

export class PlansDeleteEndpoints {
  private _apiService: TApiService;

  public constructor() {
    this._apiService = injectApiService();
  }

  public async deletePlan(floorId: number): Promise<{ message: string }> {
    const { data } = await this._apiService.delete(API.PLAN_DELETE(floorId));
    return data;// "message": "Plan successfully deleted
  }
}
