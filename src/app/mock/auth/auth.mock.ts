/** Mock dữ liệu các trang Auth full-page (1:1 với diamond.primeng.dev/auth/*). */

const IMG = '/demo/images/auth/';

/** Ảnh minh hoạ cột phải của các trang auth dạng 2 cột. */
export const AUTH_SIDE_IMAGE = { src: IMG + 'auth-image.svg', alt: 'Auth Image', width: 586, height: 676 };

/** Dòng bản quyền dưới form (Diamond: "©<năm> PrimeTek" → Diamond PrimeNG). */
export const AUTH_COPYRIGHT_OWNER = 'Diamond PrimeNG';

export const LOGIN_TEXT = {
  title: 'Login',
  subtitle: 'Please enter your details',
  google: 'Sign in with Google',
  apple: 'Sign in with Apple',
  emailPlaceholder: 'Email',
  passwordPlaceholder: 'Password',
  remember: 'Remember me',
  forgot: 'Forgot password?',
  submit: 'Login',
  footer: 'Not registered?',
  footerLink: 'Create an Account',
};

/** Giá trị điền sẵn của form đăng nhập giả lập (Diamond để trống). */
export const LOGIN_DEFAULTS = { email: '', password: '', remember: false };

export const REGISTER_TEXT = {
  title: 'Register',
  subtitle: "Let's get started",
  google: 'Register with Google',
  apple: 'Register with Apple',
  usernamePlaceholder: 'Username',
  emailPlaceholder: 'Email',
  passwordPlaceholder: 'Password',
  termsPrefix: 'I have read the ',
  terms: 'Terms and Conditions ',
  submit: 'Register',
  footer: 'Already have an account?',
  footerLink: 'Login',
};

export const FORGOT_PASSWORD_TEXT = {
  title: 'Forgot Password',
  subtitle: 'Enter your email to reset your password',
  emailPlaceholder: 'Email',
  cancel: 'Cancel',
  submit: 'Submit',
};

export const NEW_PASSWORD_TEXT = {
  title: 'Create a new password',
  subtitle: 'Lorem ipsum dolor sit amet',
  passwordPlaceholder: 'Password',
  repeatPlaceholder: 'Repeat Password',
  cancel: 'Cancel',
  submit: 'Submit',
};

export const VERIFICATION_TEXT = {
  title: 'Verification',
  subtitle: 'We have sent a code to your email: ',
  email: 'um******gn@gmail.com',
  cancel: 'Cancel',
  submit: 'Verify',
  length: 6,
};

export const LOCK_SCREEN_TEXT = {
  title: 'Screen Locked',
  subtitle: 'Please enter your password',
  passwordPlaceholder: 'Password',
  submit: 'Unlock',
};

/** "A problem? Click here and let us help you." dưới các form phụ. */
export const AUTH_HELP_TEXT = { prefix: 'A problem? ', link: 'Click here', suffix: ' and let us help you.' };

export interface ErrorPageData {
  image: string;
  /** Ảnh riêng cho dark mode (Diamond có cho 404 / oops). */
  imageDark?: string;
  /** Class kích thước ảnh. */
  imageClass: string;
  title: string;
  description: string;
  button: string;
  /** Màu nút (Tailwind bg + hover). */
  buttonClass: string;
}

export const NOT_FOUND_PAGE: ErrorPageData = {
  image: IMG + '404.png',
  imageDark: IMG + '404-dark.png',
  imageClass: 'w-64 lg:w-96',
  title: 'Error',
  description: 'Something gone wrong!',
  button: 'Go to Dashboard',
  buttonClass: 'bg-red-600 hover:bg-red-500',
};

export const ACCESS_DENIED_PAGE: ErrorPageData = {
  image: IMG + 'access-denied.png',
  imageClass: 'w-60',
  title: 'Access Denied',
  description: 'You don’t have the permissions to access this page',
  button: 'Go to Dashboard',
  buttonClass: 'bg-violet-600 hover:bg-violet-500',
};

export const OOPS_PAGE: ErrorPageData = {
  image: IMG + 'oops.png',
  imageDark: IMG + 'oops-dark.png',
  imageClass: 'w-64 lg:w-96',
  title: 'Oops!',
  description: 'There is nothing here',
  button: 'Go to Dashboard',
  buttonClass: 'bg-orange-600 hover:bg-orange-500',
};
