import { IsString, Matches, MinLength } from 'class-validator';

export class createUserDto {
  @IsString({ message: 'name is required' })
  @MinLength(3, { message: 'name must be at least 3 characters long' })
  @Matches(/^[a-zA-Z0-9]+$/, { message: 'name can only contain letters and numbers' })
  username: string;

  // dara@itc.edu.kh
  @Matches(/^[\w.-]+@[\w.-]+\.edu\.kh$/, { message: 'email is invalid' })
  email: string;

  @IsString({ message: 'password is required' })
  @Matches(/^(?=.*[*&+@!$%]).{6,10}$/, {
    message:
      'numbers, letters, and special characters (*&+@!$%) are required, and the length must be between 6 and 10 characters',
  })
  password: string;
}
