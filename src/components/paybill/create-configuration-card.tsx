import { createPaybillConfigurationAction } from "@/app/actions/paybill-config";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { PaybillFields } from "./paybill-fields";

type CreateConfigurationCardProps = {
  page: number;
  size: number;
};

export function CreateConfigurationCard({
  page,
  size,
}: CreateConfigurationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Configuration</CardTitle>
        <CardDescription>
          Add a new merchant paybill configuration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={createPaybillConfigurationAction} className="grid gap-4">
          <input name="page" type="hidden" value={String(page)} />
          <input name="size" type="hidden" value={String(size)} />
          <PaybillFields />
          <Button type="submit">Create Configuration</Button>
        </form>
      </CardContent>
    </Card>
  );
}
