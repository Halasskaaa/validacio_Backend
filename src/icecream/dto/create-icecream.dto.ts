import { IsBoolean, IsEnum, IsInt, IsNumber, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator";
import { IceCreamType } from "../../generated/prisma/browser.js";

export class CreateIcecreamDto {
    @IsString({message: "A névnek szöveges típusúnak kell lennie!"})
    @MinLength(3, {message: "A névnek legalább 3 karakter hosszúnak kell lennie!"})
    name: string;

    @IsInt({message: "Az árnak egész számnak kell lennie!"})
    @Min(0, {message: "Az ár nem lehet negatív!"})
    price: number;

    @IsNumber()
    @IsPositive()
    sugar: number;

    @IsEnum(IceCreamType)
    flavour: IceCreamType;

    @IsOptional()
    @IsBoolean()
    lactoseFree: boolean;
}
