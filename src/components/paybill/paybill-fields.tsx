import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PaybillConfiguration } from "@/lib/paybill-config";

type PaybillFieldsProps = {
  defaults?: Partial<PaybillConfiguration>;
};

export function PaybillFields({ defaults }: PaybillFieldsProps) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="paybill_no">Paybill Number</Label>
        <Input
          defaultValue={defaults?.paybill_no}
          id="paybill_no"
          name="paybill_no"
          placeholder="174379"
          type="number"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="organisation_name">Organisation Name</Label>
        <Input
          defaultValue={defaults?.organisation_name}
          id="organisation_name"
          name="organisation_name"
          placeholder="Example Ltd"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="consumer_key">Consumer Key</Label>
        <Input
          defaultValue={defaults?.consumer_key}
          id="consumer_key"
          name="consumer_key"
          placeholder="Consumer key"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="consumer_secret">Consumer Secret</Label>
        <Input
          defaultValue={defaults?.consumer_secret}
          id="consumer_secret"
          name="consumer_secret"
          placeholder="Consumer secret"
          type="password"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="pass_key">Pass Key</Label>
        <Input
          defaultValue={defaults?.pass_key}
          id="pass_key"
          name="pass_key"
          placeholder="Pass key"
          type="password"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="confirmation_url">Confirmation URL</Label>
        <Input
          defaultValue={defaults?.confirmation_url}
          id="confirmation_url"
          name="confirmation_url"
          placeholder="https://example.com/mobile/confirm/payment"
          type="url"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="validation_url">Validation URL</Label>
        <Input
          defaultValue={defaults?.validation_url}
          id="validation_url"
          name="validation_url"
          placeholder="https://example.com/mobile/validate/payment"
          type="url"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="stk_callback_url">STK Callback URL</Label>
        <Input
          defaultValue={defaults?.stk_callback_url}
          id="stk_callback_url"
          name="stk_callback_url"
          placeholder="https://example.com/mobile/stk"
          type="url"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="response_type">Response Type</Label>
        <Input
          defaultValue={defaults?.response_type}
          id="response_type"
          name="response_type"
          placeholder="Completed"
        />
      </div>
    </div>
  );
}
