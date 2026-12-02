import { IceCreamType } from "../../generated/prisma/browser.js";

export class CreateIcecreamDto {
    name: string;
    price: number;
    sugar: number;
    flavour: IceCreamType;
    lactoseFree: boolean;
}
