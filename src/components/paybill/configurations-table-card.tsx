import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { maskSecret, type PaybillConfiguration } from "@/lib/paybill-config";

type ConfigurationsTableCardProps = {
  apiMessage?: string;
  configurations: PaybillConfiguration[];
  page: number;
  size: number;
};

const buildPageHref = (page: number, size: number, edit?: string) => {
  const query = new URLSearchParams();
  query.set("page", String(page));
  query.set("size", String(size));
  if (edit) {
    query.set("edit", edit);
  }

  return `/?${query.toString()}`;
};

const truncate = (value: string | undefined, max = 32) => {
  if (!value) {
    return "Not set";
  }

  return value.length > max ? `${value.slice(0, max)}...` : value;
};

export function ConfigurationsTableCard({
  apiMessage,
  configurations,
  page,
  size,
}: ConfigurationsTableCardProps) {
  const hasNextPage = configurations.length >= size;

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Configured Paybills</CardTitle>
        <CardDescription>
          {apiMessage ??
            "Browse active configurations. Secrets are intentionally masked."}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Table>
          <TableCaption>
            Page {page + 1} · up to {size} items
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Organisation</TableHead>
              <TableHead>Paybill</TableHead>
              <TableHead>Response</TableHead>
              <TableHead>Secrets</TableHead>
              <TableHead>UUID</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {configurations.length === 0 && (
              <TableRow>
                <TableCell className="text-muted-foreground" colSpan={6}>
                  No configurations found for this page.
                </TableCell>
              </TableRow>
            )}
            {configurations.map((configuration) => (
              <TableRow key={configuration.uuid}>
                <TableCell className="font-medium">
                  {configuration.organisation_name ?? "Unnamed"}
                </TableCell>
                <TableCell>{configuration.paybill_no ?? "N/A"}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      configuration.response_type ? "default" : "secondary"
                    }
                  >
                    {configuration.response_type ?? "Not set"}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  key: {maskSecret(configuration.consumer_key)}
                </TableCell>
                <TableCell className="max-w-40 truncate font-mono text-xs">
                  {truncate(configuration.uuid)}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="outline">
                    <Link href={buildPageHref(page, size, configuration.uuid)}>
                      Edit
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Separator />

        <div className="flex items-center justify-between">
          {page === 0 ? (
            <Button disabled variant="outline">
              Previous
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link href={buildPageHref(Math.max(page - 1, 0), size)}>
                Previous
              </Link>
            </Button>
          )}
          <p className="text-muted-foreground text-xs">Page index: {page}</p>
          {hasNextPage ? (
            <Button asChild variant="outline">
              <Link href={buildPageHref(page + 1, size)}>Next</Link>
            </Button>
          ) : (
            <Button disabled variant="outline">
              Next
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
