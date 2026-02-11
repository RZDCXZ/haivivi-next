"use client";

import {
  Button,
  Input,
  Label,
  SidePanelDialog,
  SidePanelDialogContent,
  SidePanelDialogDescription,
  SidePanelDialogFooter,
  SidePanelDialogHeader,
  SidePanelDialogMain,
  SidePanelDialogSide,
  SidePanelDialogTitle,
  SidePanelDialogToggle,
  SidePanelDialogTrigger,
} from "@repo/ui";

export function SidePanelDialogTest() {
  return (
    <SidePanelDialog>
      <SidePanelDialogTrigger asChild>
        <Button variant="outline">测试 SidePanelDialog</Button>
      </SidePanelDialogTrigger>
      <SidePanelDialogContent>
        {/* 左侧参考面板 */}
        <SidePanelDialogSide>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">默认语言</h3>
              <p className="text-muted-foreground text-sm">
                查看默认语言设置以提供帮助
              </p>
            </div>
            <div className="space-y-2">
              <Label>名称</Label>
              <Input readOnly value="奶龙" />
            </div>
            <div className="space-y-2">
              <Label>描述</Label>
              <Input readOnly value="一只可爱的小龙" />
            </div>
          </div>
        </SidePanelDialogSide>

        {/* 右侧主面板 */}
        <SidePanelDialogMain>
          <SidePanelDialogHeader>
            <div className="flex items-center gap-2">
              <SidePanelDialogToggle className="-ml-2" />
              <SidePanelDialogTitle>添加/编辑英语</SidePanelDialogTitle>
            </div>
            <SidePanelDialogDescription>
              管理人员可以为已有角色小塑像添加/编辑其他语言
            </SidePanelDialogDescription>
          </SidePanelDialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">名称</Label>
              <Input id="name" placeholder="请输入名称" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">描述</Label>
              <Input id="desc" placeholder="请输入描述" />
            </div>
          </div>

          <SidePanelDialogFooter>
            <Button type="submit">确 定</Button>
          </SidePanelDialogFooter>
        </SidePanelDialogMain>
      </SidePanelDialogContent>
    </SidePanelDialog>
  );
}
