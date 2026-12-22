<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/ecommerce-dark.jpg">
    <source media="(prefers-color-scheme: light)" srcset="./.github/assets/showcase/ecommerce.jpg">
    <img alt="Diamond PrimeNG: dashboard E-Commerce" src="./.github/assets/showcase/ecommerce.jpg" width="100%">
  </picture>
</p>

<p align="center">
  <img alt="Angular 22.3" src="https://img.shields.io/badge/Angular-22.3-18181b?style=flat-square">
  <img alt="PrimeNG 21.1" src="https://img.shields.io/badge/PrimeNG-21.1-18181b?style=flat-square">
  <img alt="TypeScript 6.0" src="https://img.shields.io/badge/TypeScript-6.0-18181b?style=flat-square">
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind%20CSS-4-18181b?style=flat-square">
  <a href="#màn-hình"><img alt="57 màn hình" src="https://img.shields.io/badge/m%C3%A0n%20h%C3%ACnh-57-2f6bff?style=flat-square"></a>
  <a href="#thành-phần-dùng-chung"><img alt="33 component dùng chung" src="https://img.shields.io/badge/component%20d%C3%B9ng%20chung-33-2f6bff?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://diamond-primeng.vercel.app"><b>Demo</b></a>
  &nbsp;·&nbsp;
  <a href="#showcase"><b>Showcase</b></a>
  &nbsp;·&nbsp;
  <a href="#màn-hình"><b>Màn hình</b></a>
  &nbsp;·&nbsp;
  <a href="#thành-phần-dùng-chung"><b>Component</b></a>
  &nbsp;·&nbsp;
  <a href="#cài-đặt"><b>Cài đặt</b></a>
  &nbsp;·&nbsp;
  <a href="#cấu-trúc"><b>Cấu trúc</b></a>
  &nbsp;·&nbsp;
  <a href="#ghi-chú-kỹ-thuật"><b>Ghi chú</b></a>
</p>

**Diamond PrimeNG: template admin Diamond dựng lại 1:1 trên Angular 22.** Gồm dashboard, ứng dụng (mail, chat, file, CMS, task), UI kit, trang auth, landing và e-commerce, viết bằng Angular standalone + signals, PrimeNG 21 và Tailwind CSS 4, có cả Light và Dark.

Bản demo: **https://diamond-primeng.vercel.app**

Toàn bộ dữ liệu là **mock** (chưa nối backend thật). Các màn hình nghiệp vụ dùng chung một bộ component bọc PrimeNG trong `src/app/shared`, nên khi nối API chỉ cần thay service.

## Vì sao có repo này

- **Khớp 1:1 với Diamond.** Từng màn hình được so với bản gốc ở diamond.primeng.dev về kích thước, khoảng cách, màu và animation (mở menu, overlay, chuyển trang).
- **Light, Dark và tuỳ biến ngay trên giao diện.** Configurator đổi màu primary, màu surface, kiểu card và chế độ tối; lựa chọn được lưu lại.
- **7 kiểu menu.** Static, overlay, slim, compact, reveal, drawer và horizontal, giống template gốc.
- **Component dùng chung.** Bảng, form, dialog, upload, cây... đều đi qua `shared/components`, không gọi PrimeNG rải rác ở từng trang.
- **Angular mới nhất, không cần license key.** Chạy Angular 22 với PrimeNG 21 (MIT), tránh PrimeNG 22 vốn bắt buộc license thương mại.

## Showcase

Chụp từ bản chạy local. Ảnh tự đổi theo chế độ Light/Dark của GitHub.

<table>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/banking-dark.jpg">
<img alt="Dashboard Banking: số dư, thẻ, biểu đồ thu chi và giao dịch gần đây" src="./.github/assets/showcase/banking.jpg" width="100%">
</picture>
<br><b>Dashboard Banking</b> <sub><code>/dashboard/banking</code></sub><br>
<sub>Số dư, thẻ, biểu đồ thu chi theo tháng và danh sách giao dịch.</sub>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/mail-dark.jpg">
<img alt="Mail inbox: danh sách thư có chọn nhiều, gắn sao và lọc theo thư mục" src="./.github/assets/showcase/mail.jpg" width="100%">
</picture>
<br><b>Mail</b> <sub><code>/apps/mail/inbox</code></sub><br>
<sub>Hộp thư với thư mục, chọn nhiều, gắn sao, lưu trữ; bấm một dòng để mở thư.</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/chat-dark.jpg">
<img alt="Chat: danh sách hội thoại, khung tin nhắn và thông tin người dùng" src="./.github/assets/showcase/chat.jpg" width="100%">
</picture>
<br><b>Chat</b> <sub><code>/apps/chat</code></sub><br>
<sub>Danh sách hội thoại, khung tin nhắn và panel thông tin người dùng.</sub>
</td>
<td width="50%" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="./.github/assets/showcase/crud-dark.jpg">
<img alt="Crud: bảng sản phẩm có chọn dòng, tìm kiếm, sắp xếp và phân trang" src="./.github/assets/showcase/crud.jpg" width="100%">
</picture>
<br><b>Crud</b> <sub><code>/pages/crud</code></sub><br>
<sub>Bảng sản phẩm dựng bằng <code>custom-table</code>: chọn dòng, tìm kiếm, sắp xếp, phân trang, thêm/sửa/xoá qua dialog.</sub>
</td>
</tr>
</table>

## Cài đặt

Cần Node.js 22.22+ hoặc 24.15+ (yêu cầu của Angular 22).

```bash
npm ci
npm start            # http://localhost:4200
npm run build        # build production vào dist/
```

`src/environments/environment.ts` trỏ API về `http://localhost:8080`. Bản production để trống `apiBaseUrl` và dựa vào nginx reverse proxy (`nginx.conf`, `Dockerfile`).

Deploy Vercel: `vercel.json` đã khai báo lệnh build, thư mục `dist/hrm-mono-frontend/browser` và rewrite mọi đường dẫn về `index.html` cho router Angular. Chạy `vercel deploy --prod`.

## Màn hình

| Nhóm | Màn hình |
| --- | --- |
| Dashboard | E-Commerce, Banking, Marketing |
| Apps | CMS (Detail, Detail 2, List, Edit), Files, Chat, Mail (Inbox, Detail), Task List |
| UI Kit | Form Layout, Input, Button, Table, List, Tree, Panel, Overlay, Media, Menu, Message, File, Chart, Timeline, Misc |
| Auth | Login, Register, Verification, Forgot Password, New Password, Lock Screen, Error, Access Denied, Oops |
| Landing | Home, Contact, Features, Pricing |
| Pages | Crud, Invoice, About Us, Help, FAQ, Empty, Not Found, Free Blocks, Documentation |
| E-Commerce | Product Overview, Product List, New Product, Shopping Cart, Checkout Form, Order History, Order Summary |
| User Management | List, Create (form nhiều bước) |

## Thành phần dùng chung

Nằm trong `src/app/shared`.

| Nhóm | Component |
| --- | --- |
| Nhập liệu | `custom-input`, `custom-number-input`, `custom-date`, `input-color`, `input-tags`, `rich-editor` |
| Chọn giá trị | `custom-dropdown`, `custom-checkbox`, `custom-radio-group`, `custom-toggle-switch`, `custom-tree-select` |
| Bảng và cây | `custom-table` (có kiểu `plain` giống Diamond), `table-filter`, `custom-tree` |
| Hộp thoại và layout | `custom-dialog`, `common-dialog`, `view-dialog`, `custom-panel`, `common-tabs`, `list-detail-layout`, `scroll-area` |
| File và ảnh | `custom-file-upload`, `multi-image-upload`, `avatar-upload`, `file-preview`, `image-preview`, `image-viewer`, `carousel` |
| Khác | `custom-button`, `command-menu`, `notification-toast`, `message-error`, `label` |

Hạ tầng đi kèm:

- HTTP client axios (`http/axios-client.ts`)
- Service: `base.service`, `file.service`, `notification.service`, `common-dialog.service`, `tree-node-transformer.service`
- i18n: `i18n.service`, pipe `translate`, thông báo lỗi validation
- Validator dùng chung, tiện ích ngày tháng và URL params

## Cấu trúc

```
src/
  app.config.ts, app.routes.ts, main.ts
  app/
    layout/   Khung ứng dụng: sidebar + menu, topbar, breadcrumb, search, right menu,
              configurator (màu primary, surface, dark mode, kiểu card, 7 kiểu menu)
    pages/    Các màn hình
    mock/     Dữ liệu mock cho từng màn hình
    shared/   Component, service, i18n, validator dùng chung
  assets/layout/  SCSS layout Diamond
public/       Ảnh demo, font InterDisplay, logo
```

## Ghi chú kỹ thuật

| Thành phần | Phiên bản |
| --- | --- |
| Angular (standalone components, signals) | 22.3 |
| PrimeNG (theme Aura, `@primeuix/themes`) | 21.1.10 (MIT) |
| TypeScript | 6.0 |
| Tailwind CSS (+ `tailwindcss-primeui`) | 4 |
| Chart.js | 4.4 |

- **Giữ PrimeNG 21.** Từ bản 22, PrimeNG chuyển sang license thương mại và hiện badge "Invalid PrimeUI License" nếu thiếu key. PrimeNG 21 chỉ khai báo peer Angular `^21`, nên `package.json` dùng `overrides` để PrimeNG nhận Angular 22 (không cần `legacy-peer-deps`).
- **Change detection Eager.** Angular 22 đổi mặc định sang OnPush; mọi component khai báo `changeDetection: ChangeDetectionStrategy.Eager` để giữ cách cập nhật giao diện như trước.
- **Port tay từ PrimeNG 22.** Một số chi tiết giao diện của bản 22 được đưa về bản 21 trong `src/assets/layout/_primeng-v22-compat.scss`.

## Giấy phép

Thiết kế Diamond thuộc về PrimeTek (template trả phí); repo này là bản dựng lại giao diện để học và tham khảo. `LICENSE.md` là giấy phép MIT đi kèm mã nguồn gốc của PrimeTek.

## Credits

- Thiết kế gốc: [Diamond](https://diamond.primeng.dev) của [PrimeTek](https://primetek.com.tr)
- Thư viện UI: [PrimeNG](https://primeng.org), [Tailwind CSS](https://tailwindcss.com), [Chart.js](https://www.chartjs.org)
