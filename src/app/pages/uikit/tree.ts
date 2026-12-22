import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import type { TreeNode } from 'primeng/api';
import { TagModule } from 'primeng/tag';
import { TreeTableModule } from 'primeng/treetable';
import { CustomTreeComponent } from '../../shared/components/custom-tree/custom-tree.component';
import {
  TREE_NODES,
  TREE_TABLE_COLUMNS,
  TREE_TABLE_NODES,
  TREE_TABLE_TYPE_SEVERITY,
} from '../../mock/uikit/tree.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-tree',
  standalone: true,
  imports: [CustomTreeComponent, TreeTableModule, TagModule],
  template: `
    <div class="flex flex-col gap-8">
    <div class="card">
      <div class="font-semibold text-xl">Tree</div>
      <app-custom-tree
        [treeNodes]="treeNodes"
        [selectionMode]="null"
        [showSearch]="false"
        [showBorder]="false"
        contentClass=""
        maxHeight=""
        treeStyleClass="w-full md:w-120"
      />
    </div>

    <div class="card">
      <div class="font-semibold text-xl mb-4">TreeTable</div>
      <p-treetable
        [value]="treeTableNodes"
        [columns]="columns"
        selectionMode="checkbox"
        [(selectionKeys)]="selectionKeys"
        dataKey="key"
        [scrollable]="true"
        [tableStyle]="{ 'min-width': '50rem' }"
      >
        <ng-template #header let-columns>
          <tr>
            @for (col of columns; track col.field) {
              <th [style.width]="col.width">{{ col.header }}</th>
            }
          </tr>
        </ng-template>
        <ng-template #body let-rowNode let-rowData="rowData">
          <tr [ttRow]="rowNode">
            <td>
              <div class="flex items-center gap-2">
                <p-treetable-toggler [rowNode]="rowNode" />
                <p-treetable-checkbox [value]="rowNode" />
                <span>{{ rowData.name }}</span>
              </div>
            </td>
            <td>{{ rowData.size }}</td>
            <td><p-tag [value]="rowData.type" [severity]="severity[rowData.type] ?? 'secondary'" /></td>
          </tr>
        </ng-template>
      </p-treetable>
    </div>
    </div>
  `,
})
export class TreeDemo {
  readonly treeNodes: TreeNode[] = structuredClone(TREE_NODES);
  readonly treeTableNodes: TreeNode[] = structuredClone(TREE_TABLE_NODES);
  readonly columns = TREE_TABLE_COLUMNS;
  readonly severity = TREE_TABLE_TYPE_SEVERITY;
  selectionKeys = signal<Record<string, unknown>>({});
}
