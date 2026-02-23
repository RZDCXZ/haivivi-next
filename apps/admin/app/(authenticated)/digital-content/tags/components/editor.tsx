"use client";

import { Form, FormControl } from "@36node/next-form";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  useControl,
} from "@repo/ui";
import type { ReactNode } from "react";
import { toast } from "sonner";

import { ColorPicker } from "@/components/color-picker";
import { createTagAction } from "../actions";
import { tagSchema } from "../schema";

const defaultValue = { name: "", color: "" };

type TagEditorProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};

export function TagEditor({
  open: controlledOpen,
  onOpenChange,
  children,
}: TagEditorProps) {
  const [open, setOpen] = useControl(false, controlledOpen, onOpenChange);

  const handleSuccess = () => {
    toast.success("创建成功");
    setOpen(false);
  };

  const handleFail = () => {
    toast.error("操作失败，请稍后重试");
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>创建标签</DialogTitle>
          <DialogDescription>管理人员可以创建标签</DialogDescription>
        </DialogHeader>
        <Form
          action={createTagAction}
          className="py-4"
          defaultValue={defaultValue}
          id="tag-editor-form"
          onFail={handleFail}
          onSuccess={handleSuccess}
          schema={tagSchema}
        >
          <FormControl label="名称" name="name">
            <Input placeholder="请输入名称" />
          </FormControl>
          <FormControl label="颜色" name="color">
            <ColorPicker />
          </FormControl>
        </Form>
        <DialogFooter>
          <Button
            onClick={() => setOpen(false)}
            type="button"
            variant="outline"
          >
            取 消
          </Button>
          <Button form="tag-editor-form" type="submit">
            确 定
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
