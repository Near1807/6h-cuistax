import { BasicCard } from "../composants/cards";
import { ValidateSelection } from "../composants/db";
import { Button, Divider, Input } from "../composants/form";

export default async function register({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const params = await searchParams;
  const idsString = params.ids;
  const TimeSlots = idsString?.split(",").map(Number);
  return (
    <div className="grid grid-cols-4 grid-rows-5 min-h-screen">
      <BasicCard className="col-start-2 col-span-2 row-span-3 row-start-2">
        <form className="" action={ValidateSelection}>
          <input type="hidden" name="ids" value={idsString} />
          <div className="grid grid-cols-2">
            <Input name="nom">Nom</Input>
            <Input name="prenom">Prénom</Input>
          </div>
          <Divider />
          <div className="grid grid-cols-2">
            <Input name="email">E-mail</Input>
            <Input name="phone">Téléphone</Input>
          </div>
          <div className="item-center">
            <Button> Confirm Selection</Button>
          </div>
        </form>
      </BasicCard>
    </div>
  );
}
