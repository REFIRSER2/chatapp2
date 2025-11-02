import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { VerifyPhoneDto } from './dto/verify-phone.dto';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { email, phone, password } = registerDto;

    // Check if user exists
    if (email) {
      const existingUser = await this.usersService.findByEmail(email);
      if (existingUser) {
        throw new BadRequestException('Email already registered');
      }
    }

    if (phone) {
      const existingUser = await this.usersService.findByPhone(phone);
      if (existingUser) {
        throw new BadRequestException('Phone number already registered');
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    // Generate verification code
    const verificationCode = this.generateVerificationCode();

    // TODO: Send verification email or SMS
    // await this.sendVerificationEmail(email, verificationCode);
    // await this.sendVerificationSMS(phone, verificationCode);

    return {
      message: 'Registration successful. Please verify your email/phone.',
      userId: user.id,
      verificationCode, // Remove in production
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto);

    if (!user.isEmailVerified && !user.isPhoneVerified) {
      throw new UnauthorizedException('Please verify your email or phone first');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION'),
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  }

  async validateUser(loginDto: LoginDto) {
    const { emailOrPhone, password } = loginDto;

    let user;
    if (emailOrPhone.includes('@')) {
      user = await this.usersService.findByEmail(emailOrPhone);
    } else {
      user = await this.usersService.findByPhone(emailOrPhone);
    }

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto) {
    // TODO: Implement email verification logic
    const { email, code } = verifyEmailDto;

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Verify code (implement your verification logic)
    // For now, we'll just mark as verified
    await this.usersService.update(user.id, { isEmailVerified: true });

    return {
      message: 'Email verified successfully',
    };
  }

  async verifyPhone(verifyPhoneDto: VerifyPhoneDto) {
    // TODO: Implement phone verification logic
    const { phone, code } = verifyPhoneDto;

    const user = await this.usersService.findByPhone(phone);
    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Verify code (implement your verification logic)
    // For now, we'll just mark as verified
    await this.usersService.update(user.id, { isPhoneVerified: true });

    return {
      message: 'Phone verified successfully',
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get('JWT_REFRESH_SECRET'),
      });

      const newPayload: JwtPayload = {
        sub: payload.sub,
        email: payload.email,
        phone: payload.phone,
        role: payload.role,
      };

      const accessToken = this.jwtService.sign(newPayload);

      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private generateVerificationCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}
