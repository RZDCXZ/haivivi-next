"use client";

import "./color-picker.css";

import { cn } from "@repo/ui/lib/utils";
import { PaletteIcon } from "lucide-react";
import type {
  ChangeEvent,
  ComponentPropsWithoutRef,
  ComponentType,
} from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ColorResult } from "react-color";
import { ChromePicker } from "react-color";

const ChromePickerComponent =
  // react-color 在 React 19 下的类型兼容问题，沿用 platform-core 的处理方式
  ChromePicker as unknown as ComponentType<Record<string, unknown>>;

const HEX_REGEX = /^#[0-9A-Fa-f]{6}$/;

type ColorPickerProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "onChange"
> & {
  value?: string;
  onChange?: (color: string) => void;
  placement?: "top" | "bottom";
};

export function ColorPicker({
  value,
  onChange,
  placement = "bottom",
  placeholder = "请输入颜色",
  className,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedby,
  id,
  name,
  disabled,
  onBlur,
  ...restInputProps
}: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const initialValue = (value ?? "").toUpperCase();
  const [currentColor, setCurrentColor] = useState(
    HEX_REGEX.test(initialValue) ? initialValue : ""
  );
  const [inputValue, setInputValue] = useState(initialValue);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const nextValue = (value ?? "").toUpperCase();
    setInputValue(nextValue);

    if (nextValue === "") {
      setCurrentColor("");
      return;
    }

    if (HEX_REGEX.test(nextValue)) {
      setCurrentColor(nextValue);
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        panelRef.current &&
        !panelRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handlePickerChange = useCallback(
    (colorResult: ColorResult) => {
      const hex = colorResult.hex.toUpperCase();
      setCurrentColor(hex);
      setInputValue(hex);
      onChange?.(hex);
    },
    [onChange]
  );

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const nextValue = e.target.value.toUpperCase();
      setInputValue(nextValue);
      onChange?.(nextValue);

      if (HEX_REGEX.test(nextValue)) {
        setCurrentColor(nextValue);
      }
    },
    [onChange]
  );

  const isValidHex = HEX_REGEX.test(inputValue);
  const pickerColor = isValidHex ? inputValue : currentColor || "#000000";

  return (
    <div className="color-picker relative" ref={containerRef}>
      <div
        aria-invalid={ariaInvalid}
        className={cn(
          "flex h-9 w-full min-w-0 items-center rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow] md:text-sm dark:bg-input/30",
          "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          disabled &&
            "pointer-events-none cursor-not-allowed opacity-50 focus-within:ring-0",
          className
        )}
      >
        {isValidHex && (
          <div
            className="size-5 shrink-0 rounded-md shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]"
            style={{ backgroundColor: currentColor }}
          />
        )}
        <input
          {...restInputProps}
          aria-describedby={ariaDescribedby}
          aria-invalid={ariaInvalid}
          className={cn(
            "min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground",
            isValidHex ? "ml-2" : undefined
          )}
          disabled={disabled}
          id={id}
          name={name}
          onBlur={onBlur}
          onChange={handleInputChange}
          placeholder={placeholder}
          ref={inputRef}
          type="text"
          value={inputValue}
        />
        <button
          aria-label="打开取色板"
          className="ml-2 shrink-0 cursor-pointer text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none"
          onClick={() => {
            setOpen((prev) => !prev);
            inputRef.current?.focus();
          }}
          type="button"
        >
          <PaletteIcon className="size-4" />
        </button>
      </div>

      {open && (
        <div
          className={cn(
            "absolute right-0 z-50",
            placement === "bottom" ? "top-full mt-2" : "bottom-full mb-2"
          )}
          ref={panelRef}
        >
          <div className="overflow-hidden rounded-md border bg-background shadow-lg">
            <ChromePickerComponent
              color={pickerColor}
              disableAlpha
              onChange={handlePickerChange}
            />
          </div>
        </div>
      )}
    </div>
  );
}
