import { Injectable } from '@angular/core';
import { TreeNode } from 'primeng/api';

/**
 * Service để transform dữ liệu API thành TreeNode cho PrimeNG Tree components
 */
@Injectable({
  providedIn: 'root',
})
export class TreeNodeTransformerService {
  /**
   * Transform một item API thành TreeNode
   * @param item - Dữ liệu từ API
   * @param config - Cấu hình mapping các field
   * @returns TreeNode đã transform
   */
  transformToTreeNode(item: any, config?: TreeNodeConfig): TreeNode {
    const children = Array.isArray(item.children)
      ? item.children.map((child: any) =>
          this.transformToTreeNode(child, config),
        )
      : undefined;

    const node: TreeNode = {
      key: this.extractValue(
        item,
        config?.keyField || ['key', 'id', 'name', 'displayName'],
      ),
      label: this.extractValue(
        item,
        config?.labelField || ['label', 'displayName', 'name'],
      ),
      data: item.data ?? item,
      type: item.type,
      selectable: config?.selectable ?? true,
      children,
      expanded: item.expanded === true || config?.expandedByDefault === true,
      leaf: !children || children.length === 0,
      icon: this.normalizeIconClass(item.icon),
    };

    return node;
  }

  /**
   * Transform mảng items thành mảng TreeNode
   * @param items - Mảng dữ liệu từ API
   * @param config - Cấu hình mapping
   * @returns Mảng TreeNode
   */
  transformArrayToTreeNodes(items: any[], config?: TreeNodeConfig): TreeNode[] {
    if (!Array.isArray(items)) {
      return [];
    }
    return items.map((item) => this.transformToTreeNode(item, config));
  }

  /**
   * Lấy giá trị từ item theo thứ tự ưu tiên các field
   * @param item - Object chứa data
   * @param fields - Mảng tên field theo thứ tự ưu tiên
   * @returns Giá trị tìm được hoặc empty string
   */
  private extractValue(item: any, fields: string | string[]): string {
    if (typeof fields === 'string') {
      return item[fields] ?? '';
    }

    for (const field of fields) {
      if (item[field] != null) {
        return String(item[field]);
      }
    }
    return '';
  }

  /**
   * Normalize icon class name (thêm 'pi' prefix nếu chưa có)
   * Ensures 'pi-xxx' becomes 'pi pi-xxx' for PrimeNG compatibility
   * @param icon - Tên icon
   * @returns Icon class chuẩn hóa hoặc undefined nếu không có icon
   */
  private normalizeIconClass(icon?: string): string | undefined {
    if (!icon || typeof icon !== 'string') return undefined;

    const parts = icon.split(/\s+/).filter((p) => !!p);
    if (parts.length === 0) return undefined;

    // Ensure base 'pi' class exists
    if (!parts.includes('pi')) {
      parts.unshift('pi');
    }

    // Only return if we have a valid pi-* icon
    if (!parts.some((p) => p.startsWith('pi-'))) {
      return undefined;
    }

    return parts.join(' ');
  }

  /**
   * Lấy tất cả các node đã được chọn (bao gồm cả children)
   * @param selectedNodes - Mảng TreeNode đã chọn
   * @param extractField - Field cần lấy từ node.data (mặc định: 'id')
   * @returns Mảng giá trị đã extract
   */
  extractSelectedValues<T = string>(
    selectedNodes: TreeNode[],
    extractField: string = 'id',
  ): T[] {
    const values: T[] = [];

    for (const node of selectedNodes || []) {
      if (!node) continue;

      // Lấy từ node.data[extractField]
      const valueFromData = node.data?.[extractField] as T | undefined;

      // Fallback về node.key nếu không tìm thấy
      const key = (typeof node === 'string' ? node : node.key) as T | undefined;

      const candidate = valueFromData || key;

      if (candidate && !values.includes(candidate)) {
        values.push(candidate);
      }
    }

    return values;
  }
}

/**
 * Cấu hình cho việc transform TreeNode
 */
export interface TreeNodeConfig {
  /** Field để lấy key (ưu tiên theo thứ tự) */
  keyField?: string | string[];

  /** Field để lấy label (ưu tiên theo thứ tự) */
  labelField?: string | string[];

  /** Có thể chọn node hay không (mặc định: true) */
  selectable?: boolean;

  /** Mở rộng tất cả node mặc định (mặc định: false) */
  expandedByDefault?: boolean;
}
