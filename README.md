# hrm-mono-frontend

Frontend Angular dựng lại giao diện template **Diamond** (PrimeNG) với logo **VAPG**, chạy bằng dữ liệu mock (chưa nối backend thật).

## Công nghệ

| Thành phần | Phiên bản |
| --- | --- |
| Angular (standalone components, signals) | 22.3 |
| PrimeNG (theme Aura, `@primeuix/themes`) | 21.1.10 (MIT) |
| TypeScript | 6.0 |
| Tailwind CSS (+ `tailwindcss-primeui`) | 4 |
| Chart.js | 4.4 |

Ghi chú:

- Giữ PrimeNG 21 vì từ bản 22 PrimeNG chuyển sang license thương mại (cần license key). PrimeNG 21 chỉ khai báo peer Angular `^21`, nên `package.json` dùng `overrides` để PrimeNG nhận Angular 22.
- Mọi component khai báo `changeDetection: ChangeDetectionStrategy.Eager` để giữ cách cập nhật giao diện như trước Angular 22 (Angular 22 đổi mặc định sang OnPush).
- Một số hành vi/giao diện của PrimeNG 22 được port tay sang bản 21 (xem `src/assets/layout/_primeng-v22-compat.scss`).

## Chạy dự án

```bash
npm ci
npm start            # http://localhost:4200
npm run build        # build production vào dist/
```

`src/environments/environment.ts` trỏ API về `http://localhost:8080`; bản production để trống `apiBaseUrl` và dựa vào nginx reverse proxy (`nginx.conf`, `Dockerfile`).

## Cấu trúc

```
src/
  app.config.ts, app.routes.ts, main.ts
  app/
    layout/   Khung ứng dụng: sidebar + menu, topbar, breadcrumb, search, right menu,
              configurator (màu primary, surface, dark mode, kiểu card, 7 kiểu menu:
              static, overlay, slim, compact, reveal, drawer, horizontal)
    pages/    Các màn hình (xem bên dưới)
    mock/     Dữ liệu mock cho từng màn hình
    shared/   Component, service, i18n, validator dùng chung
  assets/layout/  SCSS layout Diamond
public/       Ảnh demo, font InterDisplay, logo
```

## Màn hình

- **Dashboard:** E-Commerce, Banking, Marketing
- **Apps:**
  - CMS: Detail, Detail 2, List, Edit
  - Files
  - Chat
  - Mail: Inbox, Detail
  - Task List
- **UI Kit:** Form Layout, Input, Button, Table, List, Tree, Panel, Overlay, Media, Menu, Message, File, Chart, Timeline, Misc
- **Auth:** Login, Register, Verification, Forgot Password, New Password, Lock Screen, Error, Access Denied, Oops
- **Landing:** Home, Contact, Features, Pricing
- **Pages:** Crud, Invoice, About Us, Help, FAQ, Empty, Not Found, Free Blocks, Documentation
- **E-Commerce:** Product Overview, Product List, New Product, Shopping Cart, Checkout Form, Order History, Order Summary
- **User Management:** List, Create (form nhiều bước)

## Thành phần dùng chung (`src/app/shared`)

**Component bọc PrimeNG**

- Form:
  - Nhập liệu: `custom-input`, `custom-number-input`, `custom-date`, `input-color`, `input-tags`, `rich-editor`
  - Chọn giá trị: `custom-dropdown`, `custom-checkbox`, `custom-radio-group`, `custom-toggle-switch`, `custom-tree-select`
- Bảng và cây: `custom-table` (có kiểu `plain` giống Diamond), `table-filter`, `custom-tree`
- Hộp thoại và layout: `custom-dialog`, `common-dialog`, `view-dialog`, `custom-panel`, `common-tabs`, `list-detail-layout`, `scroll-area`
- File và ảnh: `custom-file-upload`, `multi-image-upload`, `avatar-upload`, `file-preview`, `image-preview`, `image-viewer`, `carousel`
- Khác: `custom-button`, `command-menu`, `notification-toast`, `message-error`, `label`

**Hạ tầng**

- HTTP client: axios (`http/axios-client.ts`)
- Service: `base.service`, `file.service`, `notification.service`, `common-dialog.service`, `tree-node-transformer.service`
- i18n: `i18n.service`, `translate` pipe, thông báo lỗi validation
- Validator dùng chung, tiện ích ngày tháng và URL params
