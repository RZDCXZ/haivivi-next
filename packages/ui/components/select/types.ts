export type SelectOption<TData = unknown> = {
  key: string;
  label: string;
  value: TData;
  disabled?: boolean;
};
