import { listUsers } from "@repo/services/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";

export default async function UsersPage() {
  const users = await listUsers();

  console.log(users);

  return (
    <Card>
      <CardHeader>
        <CardTitle>用户列表</CardTitle>
      </CardHeader>
      <CardContent />
    </Card>
  );
}
