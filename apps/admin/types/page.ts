/**
 * App Router 页面组件 props
 *
 * searchParams 与 params 在 Next.js 15+ 中为 Promise
 */
export type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  params?: Promise<Record<string, string>>;
};
