import { IsEmail, IsInt, IsString, Length, MaxLength } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @Length(20, 60, { message: 'Store name must be between 20 and 60 characters' })
  name: string;

  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsString()
  @MaxLength(400, { message: 'Address cannot exceed 400 characters' })
  address: string;

  @IsInt({ message: 'Owner ID must be a valid user ID' })
  ownerId: number;
}