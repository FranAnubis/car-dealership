import { IsString, MinLength } from 'class-validator';

export class CreateCarDto {

    @IsString()
    @MinLength(3)
    readonly model: string;

    @IsString()
    readonly brand: string;
}