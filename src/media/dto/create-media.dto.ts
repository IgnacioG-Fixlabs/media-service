import { IsNotEmpty, IsString } from 'class-validator';
export class CreateMediaDto {
    @IsString()
    @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
    public name: string;
    @IsString()
    public url: string;
}
