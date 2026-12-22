import {
  BuildParamsOptions,
  buildUrlSearchParams,
} from '../utils/url-params.util';
import { formatDateForApi } from '../utils/date.util';

export abstract class BaseService {
  protected buildSearchParams(
    filters: Record<string, any>,
    options?: BuildParamsOptions,
  ): URLSearchParams {
    const defaults: BuildParamsOptions = {
      arrayFormat: 'repeat',
      combineSort: true,
      sortParamName: 'sort',
      keyMap: { termSearch: 'searchTerm' },
      dateSerializer: formatDateForApi,
      skipNull: true,
      skipUndefined: true,
      skipEmptyString: true,
      trimStrings: true,
    };
    return buildUrlSearchParams(filters, { ...defaults, ...(options || {}) });
  }
}
