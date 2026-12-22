/**
 * Mock nội dung trang Start / Documentation (cùng cấu trúc, tiêu đề với Diamond; tên sản phẩm là Diamond PrimeNG,
 * phiên bản và đường dẫn file theo dự án này).
 *
 * Đoạn văn là mảng các phần: chuỗi thường, `{ path }` (span màu primary), `{ code }` (nhãn code nền highlight).
 */
export type DocInline = string | { code: string } | { path: string };

export type DocBlock =
  | { type: 'p'; parts: DocInline[] }
  | { type: 'pre'; code: string }
  | { type: 'ul'; items: DocInline[][] };

export interface DocSection {
  title: string;
  blocks: DocBlock[];
}

export const DOC_TITLE = 'Documentation';

export const DOC_SECTIONS: DocSection[] = [
  {
    title: 'Get Started',
    blocks: [
      {
        type: 'p',
        parts: [
          'Diamond PrimeNG is an application template for Angular and is distributed as a CLI project. Current versions are Angular v22 with PrimeNG v21. In case CLI is not installed already, use the command below to set it up.',
        ],
      },
      { type: 'pre', code: 'npm install -g @angular/cli' },
      {
        type: 'p',
        parts: [
          'Once CLI is ready in your system, extract the contents of the zip file distribution, cd to the directory, install the libraries from npm and then execute "ng serve" to run the application in your local environment.',
        ],
      },
      { type: 'pre', code: 'npm install\nng serve' },
      { type: 'p', parts: ['The application should run at ', { code: 'http://localhost:4200/' }, ' to view the application in your local environment.'] },
    ],
  },
  {
    title: 'Structure',
    blocks: [
      {
        type: 'p',
        parts: [
          'Diamond PrimeNG consists of a couple folders, demos and layout have been separated so that you can easily remove what is not necessary for your application like the demos.',
        ],
      },
      {
        type: 'ul',
        items: [
          [{ path: 'src/app/layout' }, ': Main layout files, required.'],
          [{ path: 'src/app/pages' }, ': Demo pages like Dashboard, optional.'],
          [{ path: 'src/app/mock' }, ': Mock data used in demos, optional.'],
          [{ path: 'public/demo/' }, ': Public assets used in demos, optional.'],
          [{ path: 'public/layout/' }, ': Public assets used for the main layout, required.'],
          [{ path: 'src/assets/layout' }, ': Resources of the main layout, required.'],
        ],
      },
    ],
  },
  {
    title: 'Menu',
    blocks: [
      {
        type: 'p',
        parts: ['Main menu is defined at ', { code: 'src/app/layout/menu.model.ts' }, ' file. Update the ', { code: 'APP_MENU' }, ' constant to define your own menu items.'],
      },
    ],
  },
  {
    title: 'Layout Service',
    blocks: [
      {
        type: 'p',
        parts: [
          { code: 'src/app/layout/layout.service.ts' },
          ' is a service that manages layout state changes, including dark mode, PrimeNG theme, menu modes, and states.',
        ],
      },
    ],
  },
  {
    title: 'Tailwind CSS',
    blocks: [{ type: 'p', parts: ['The demo pages are developed with Tailwind CSS however the core application shell mainly uses custom CSS.'] }],
  },
  {
    title: 'Variables',
    blocks: [
      {
        type: 'p',
        parts: [
          'CSS variables used in the template are derived from the default theme. Customize them through the CSS variables in ',
          { code: 'src/assets/layout/layout.scss' },
          '.',
        ],
      },
    ],
  },
];
