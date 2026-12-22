export type ArrayFormat = 'repeat' | 'brackets' | 'comma';

export interface BuildParamsOptions {
  arrayFormat?: ArrayFormat;
  combineSort?: boolean;
  sortParamName?: string;
  sortByKey?: string;
  sortDirKey?: string;
  keyMap?: Record<string, string>;
  dateSerializer?: (d: Date) => string;
  skipNull?: boolean;
  skipUndefined?: boolean;
  skipEmptyString?: boolean;
  trimStrings?: boolean;
}

function isDate(v: any): v is Date {
  return v instanceof Date && !isNaN(v.getTime());
}

function serializeValue(v: any, dateSerializer: (d: Date) => string): string {
  if (isDate(v)) return dateSerializer(v);
  return String(v);
}

export function buildUrlSearchParams(
  input: Record<string, any>,
  options?: BuildParamsOptions,
): URLSearchParams {
  const opts: Required<BuildParamsOptions> = {
    arrayFormat: 'repeat',
    combineSort: true,
    sortParamName: 'sort',
    sortByKey: 'sortBy',
    sortDirKey: 'sortDir',
    keyMap: {},
    dateSerializer: (d) => d.toISOString(),
    skipNull: true,
    skipUndefined: true,
    skipEmptyString: true,
    trimStrings: true,
    ...(options || {}),
  };

  const params = new URLSearchParams();

  const { sortBy, sortDir, ...rest } = input || {};

  const appendOne = (rawKey: string, value: any) => {
    let key = opts.keyMap[rawKey] || rawKey;

    if (value === undefined && opts.skipUndefined) return;
    if (value === null && opts.skipNull) return;

    if (Array.isArray(value)) {
      if (opts.arrayFormat === 'comma') {
        const joined = value
          .filter(
            (v) =>
              !(v === undefined && opts.skipUndefined) &&
              !(v === null && opts.skipNull),
          )
          .map((v) => serializeValue(v, opts.dateSerializer))
          .join(',');
        if (joined === '' && opts.skipEmptyString) return;
        params.append(key, joined);
        return;
      }

      const keyName = opts.arrayFormat === 'brackets' ? `${key}[]` : key;
      value.forEach((item) => {
        if (item === undefined && opts.skipUndefined) return;
        if (item === null && opts.skipNull) return;
        const s = serializeValue(item, opts.dateSerializer);
        if (opts.skipEmptyString && s.trim() === '') return;
        params.append(keyName, s);
      });
      return;
    }

    if (isDate(value)) {
      params.append(key, opts.dateSerializer(value));
      return;
    }

    if (typeof value === 'string') {
      const str = opts.trimStrings ? value.trim() : value;
      if (opts.skipEmptyString && str === '') return;
      params.append(key, str);
      return;
    }

    if (typeof value === 'number' || typeof value === 'boolean') {
      params.append(key, String(value));
      return;
    }
  };

  Object.keys(rest).forEach((k) => appendOne(k, (rest as any)[k]));

  if (opts.combineSort) {
    if (sortBy) {
      const dir = sortDir || 'asc';
      params.append(opts.sortParamName, `${sortBy},${dir}`);
    }
  } else {
    if (sortBy) appendOne(opts.sortByKey, sortBy);
    if (sortDir) appendOne(opts.sortDirKey, sortDir);
  }

  return params;
}
