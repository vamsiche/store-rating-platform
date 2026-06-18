import { IsInt, Max, Min } from 'class-validator';

export class UpdateRatingDto {
  @IsInt()
  @Min(1, { message: 'Rating must be at least 1' })
  @Max(5, { message: 'Rating cannot be greater than 5' })
  rating: number;
}