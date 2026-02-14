"use client";

import { useEffect } from "react";
import type { Path } from "react-hook-form";
import type { z } from "zod";

import { useFormContext } from "./context";
import type { FormZodType } from "./types";

export type HiddenFieldProps = {
  name: string;
  // biome-ignore lint/suspicious/noExplicitAny: hidden field value can be any form value type
  value: any;
};

export function HiddenField({ name, value }: HiddenFieldProps) {
  const context = useFormContext();

  useEffect(() => {
    if (context?.form) {
      context.form.setValue(name as Path<z.infer<FormZodType>>, value, {
        shouldDirty: false, // 不标记为脏
        shouldValidate: false, // 不触发验证
        shouldTouch: false, // 不标记为已触摸
      });
    }
  }, [context, name, value]);

  // 返回 null，不渲染实际的 hidden input
  return null;
}
