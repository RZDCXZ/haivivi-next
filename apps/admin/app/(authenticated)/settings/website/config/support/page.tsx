export default function SupportConfigPage() {
  return (
    <div>
      <h2 className="mb-2 font-semibold text-lg">分类管理支持中心内容</h2>
      <p className="mb-4 text-muted-foreground text-sm">
        管理员可以配置分类及其内容，以便于用户展示
      </p>
      <div className="space-y-4">
        <div>
          <label
            className="mb-1.5 block font-medium text-sm"
            htmlFor="support-content"
          >
            内容
          </label>
          <textarea
            className="min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            id="support-content"
            placeholder="输入支持中心内容，使用Markdown格式。
使用H1字体编写大类名称，使用H2字体编辑子内容title，使用description编辑子内容，注意保存顺序代表最终的展示顺序"
          />
        </div>
      </div>
    </div>
  );
}
