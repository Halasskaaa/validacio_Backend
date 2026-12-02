import { IsBoolean, IsEnum, IsInt, IsOptional, IsPositive, IsString, Min, MinLength } from "class-validator";
import { CakeType } from "../../generated/prisma/enums.js";

export class CreateCakeDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsInt()
    @Min(0)
    price: number;

    @IsInt()
    @IsPositive()
    meret: number;

    @IsEnum(CakeType)
    fajta: CakeType;

    @IsOptional()
    @IsBoolean()
    lactoseFree?: boolean;
}

