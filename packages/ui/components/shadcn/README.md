# shadcn/ui 组件自定义修改记录

记录对 shadcn/ui 原始组件的自定义修改，便于升级时对照。

## dialog.tsx

**修改内容**：DialogContent 滚动方式从固定居中改为遮罩层滚动。

**原始行为**：Content 使用 `fixed top-[50%] left-[50%] translate` 居中，内容过长时溢出视口且无法滚动。

**修改后行为**：

- Content 嵌套在 Overlay 内部（而非兄弟关系）
- Overlay 作为滚动容器：`flex items-start justify-center overflow-y-auto p-4`
- Content 改为 `relative my-auto`，内容短时居中，内容长时从顶部开始并可在遮罩层内滚动
- 移除了 `fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] max-w-[calc(100%-2rem)]`，间距由 Overlay 的 `p-4` 控制

**新增 props**：

- `DialogContent` 增加 `showCloseButton` prop（默认 `true`），控制关闭按钮显示
- `DialogFooter` 增加 `showCloseButton` prop（默认 `false`），可在 footer 添加关闭按钮
