import Link from "next/link";

import { updatePaybillConfigurationAction } from "@/app/actions/paybill-config";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PaybillConfiguration } from "@/lib/paybill-config";

import { PaybillFields } from "./paybill-fields";

type EditConfigurationCardProps = {
  editingConfiguration?: PaybillConfiguration;
  page: number;
  size: number;
};

const buildPageHref = (page: number, size: number) => {
  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("size", String(size));
  return `/?${query.toString()}`;
};

export function EditConfigurationCard({
  editingConfiguration,
  page,
  size,
}: EditConfigurationCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Configuration</CardTitle>
        <CardDescription>
          Select a row using the edit button to prefill this form.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {!editingConfiguration && (
          <p className="text-muted-foreground text-sm">
            No configuration selected.
          </p>
        )}

        {editingConfiguration && (
          <form
            action={updatePaybillConfigurationAction}
            className="grid gap-4"
          >
            <input name="page" type="hidden" value={String(page)} />
            <input name="size" type="hidden" value={String(size)} />
            <input
              name="uuid"
              type="hidden"
              value={editingConfiguration.uuid}
            />
            <PaybillFields defaults={editingConfiguration} />
            <div className="flex gap-2">
              <Button type="submit">Update Configuration</Button>
              <Button asChild type="button" variant="outline">
                <Link href={buildPageHref(page, size)}>Clear</Link>
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
