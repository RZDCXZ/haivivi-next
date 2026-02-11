import { SidePanelDialogTest } from "../side-panel-dialog-test";

export default function HomeConfigPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 font-semibold text-lg">首页配置</h2>
        <p className="text-muted-foreground text-sm">
          管理员可以配置首页展示内容
        </p>
      </div>

      {/* 组件测试区域 */}
      <div className="border-t pt-4">
        <div className="mb-2 text-muted-foreground text-sm">组件测试区域</div>
        <SidePanelDialogTest />
      </div>
    </div>
  );
}
