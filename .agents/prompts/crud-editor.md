# CRUD Editor 提示词

为 Admin 后台的数据表格页面添加创建、编辑、删除功能。

## 前置条件

确保目标模块已具备以下文件：

- `page.tsx` — Server Component，数据获取
- `schema.ts` — Zod schema（`searchSchema` + 表单 schema）
- `components/data-table-row-actions.tsx` — 行操作菜单

## 提示词

### 第一步：创建 Editor 组件

```
在 {模块路径}/components/ 下创建 editor.tsx，实现创建/编辑弹窗。

要求：
1. 使用 Dialog（@repo/ui）+ Form/FormControl（@36node/next-form）
2. 通过 prompt prop 区分创建/编辑模式（有值=编辑，无值=创建）
3. 支持两种使用方式：
   - 非受控：通过 children 作为 DialogTrigger（用于 toolbar 新增按钮）
   - 受控：通过 open/onOpenChange 控制（用于 row-actions 编辑菜单）
4. 使用 Form 的 action 属性提交，配合 onSuccess/onFail 回调
5. 编辑模式用 action.bind(null, id) 绑定 id 参数
6. 表单 schema 复用 schema.ts 中已有的定义
7. 为创建模式提供 defaultValue 常量（模块级，避免重复创建引用）

参考实现：
- Form 用法参考 apps/admin/app/(authenticated)/digital-content/chat-topics/components/sheet.tsx
- actions 定义参考 apps/admin/app/(authenticated)/digital-content/preset-prompts/actions/index.ts
```

### 第二步：接入创建入口

```
修改 {模块路径}/components/data-table-toolbar.tsx，用 Editor 组件包裹 DataTableAddButton：

<XxxEditor>
  <DataTableAddButton />
</XxxEditor>

Editor 内部用 DialogTrigger asChild 包裹 children，点击即打开创建弹窗。
```

### 第三步：接入编辑入口

```
修改 {模块路径}/components/data-table-row-actions.tsx，给"编辑"菜单项接入 Editor：

1. 添加 editorOpen state
2. DropdownMenuItem 通过 onSelect 设置 editorOpen(true)
3. 在 DropdownMenu 内渲染 Editor 组件（受控模式），传入 row.original 数据

注意：DropdownMenuItem 的 onSelect 回调在菜单关闭后触发，不需要 e.preventDefault()。
```

### 第四步：实现删除功能

```
在 data-table-row-actions.tsx 中实现删除：

1. 使用 confirm() 弹出确认框（@repo/ui）
2. 确认后调用 delete*Action
3. 成功 toast.success，失败 toast.error(result.error.message)
```

## 关键模式

### Editor 组件结构

```tsx
const defaultValue = { field1: "", field2: "" };

type XxxEditorProps = {
  item?: XxxType;           // 有值=编辑，无值=创建
  open?: boolean;           // 受控模式
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;     // 非受控模式的触发器
};

export function XxxEditor({ item, open, onOpenChange, children }) {
  const [open, setOpen] = useControl(false, controlledOpen, onOpenChange);
  const isEdit = !!item;
  const action = isEdit
    ? updateAction.bind(null, item.id)
    : createAction;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent>
        <DialogHeader>...</DialogHeader>
        <Form
          action={action}
          defaultValue={isEdit ? item : defaultValue}
          schema={formSchema}
          onSuccess={() => { toast.success(...); setOpen(false); }}
          onFail={() => { toast.error(...); }}
        >
          <FormControl label="..." name="...">
            <Input />
          </FormControl>
        </Form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>取 消</Button>
          <Button form="..." type="submit">确 定</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### Actions 结构

```tsx
"use server";

import { makeAction } from "@repo/lib/action";

const revalidate = () => revalidatePath(sitemap.xxx());

export const createXxxAction = makeAction(async (data: XxxInput) => {
  const result = await createXxx(data);
  revalidate();
  return result;
});

export const updateXxxAction = makeAction(
  async (id: string, data: XxxInput) => {
    const result = await updateXxx(id, data);
    revalidate();
    return result;
  },
);

export const deleteXxxAction = makeAction(async (id: string) => {
  const result = await deleteXxx(id);
  revalidate();
  return result;
});
```

### 删除确认结构

```tsx
const handleDelete = async () => {
  const confirmed = await confirm({
    title: "确认删除",
    description: "确定要删除此项吗？此操作无法撤销。",
    confirmText: "删 除",
    cancelText: "取 消",
    variant: "destructive",
  });

  if (confirmed) {
    const result = await deleteXxxAction(item.id);
    if (result.success) {
      toast.success("删除成功");
    } else {
      toast.error(result.error.message);
    }
  }
};
```

## 注意事项

- Form 使用 `action` 属性而非 `onSubmit`，后端错误会自动渲染到表单字段上
- `defaultValue` 提取为模块级常量，避免每次渲染创建新引用
- Schema 中 `z.string().min(1, "xxx")` 处理空字符串；若字段可能为 `undefined`，需额外处理
- 编辑模式通过 `.bind(null, id)` 将 id 柯里化到 action 中，保持 Form action 签名一致
