"use client";

import { Form, FormControl } from "@36node/next-form";
import type { PresetPrompt } from "@repo/services/haivivi";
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
  Textarea,
  useControl,
} from "@repo/ui";
import type { ReactNode } from "react";
import { toast } from "sonner";

import { createPromptAction, updatePromptAction } from "../actions";
import { promptSchema } from "../schema";

const defaultValue = { title: "", content: "" };

type PromptEditorProps = {
  prompt?: PresetPrompt;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};

export function PromptEditor({
  prompt,
  open: controlledOpen,
  onOpenChange,
  children,
}: PromptEditorProps) {
  const [open, setOpen] = useControl(false, controlledOpen, onOpenChange);
  const isEdit = !!prompt;
  const action = isEdit
    ? updatePromptAction.bind(null, prompt.id)
    : createPromptAction;

  const handleSuccess = () => {
    toast.success(isEdit ? "更新成功" : "创建成功");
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
          <DialogTitle>
            {isEdit ? "编辑预设提示词" : "创建预设提示词"}
          </DialogTitle>
          <DialogDescription>
            管理人员可以{isEdit ? "编辑" : "创建"}预设提示词
          </DialogDescription>
        </DialogHeader>
        <Form
          action={action}
          className="py-4"
          defaultValue={isEdit ? prompt : defaultValue}
          id="prompt-editor-form"
          onFail={handleFail}
          onSuccess={handleSuccess}
          schema={promptSchema}
        >
          <FormControl label="标题" name="title">
            <Input placeholder="请输入标题" />
          </FormControl>
          <FormControl label="内容" name="content">
            <Textarea className="min-h-32" placeholder="请输入内容" />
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
          <Button form="prompt-editor-form" type="submit">
            确 定
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
