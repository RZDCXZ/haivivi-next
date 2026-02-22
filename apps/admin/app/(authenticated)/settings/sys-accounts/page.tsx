import { listAllUsers } from "@repo/services/auth/user";

import { PageHeader } from "@/components/page-header";
import { AccountsDataTable } from "./components/data-table";

export default async function AccountsPage() {
  const users = await listAllUsers({ ns: "sys" });

  return (
    <>
      <PageHeader title="账户管理" />
      <AccountsDataTable users={users} />
    </>
  );
}
