import argon2 from "argon2";

import service from "../../service.mjs";
import { AppError } from "../../shared/errors/app-error.js";
import { authRepository } from "./auth.repository.js";
import { LoginInput } from "./auth.schema.js";
import { jwtVerify, SignJWT } from "jose";
import { AUTH_TOKEN_TTL_SECONDS } from "./auth.constants.js";

const jwtSecretKey = new TextEncoder().encode(
  service.input().jwtSecret.expose(),
);

export const authService = {
  async login(input: LoginInput) {
    const user = await authRepository.findByUsername(input.username);

    if (!user) {
      throw new AppError(401, "Invalid username or password");
    }

    const passwordValid = await argon2.verify(
      user.passwordHash,
      input.password,
    );

    if (!passwordValid) {
      throw new AppError(401, "Invalid username or password");
    }

    const token = await new SignJWT({
      username: user.username,
    })
      .setProtectedHeader({
        alg: "HS256",
      })
      .setSubject(user.id)
      .setIssuedAt()
      .setExpirationTime(`${AUTH_TOKEN_TTL_SECONDS}s`)
      .sign(jwtSecretKey);

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    };
  },

  async verifyAccessToken(token: string) {
    try {
      const { payload } = await jwtVerify(token, jwtSecretKey, {
        algorithms: ["HS256"],
      });

      if (
        typeof payload.sub !== "string" ||
        typeof payload.username !== "string"
      ) {
        throw new Error("Invalid token payload");
      }

      return {
        userId: payload.sub,
        username: payload.username,
      };
    } catch {
      throw new AppError(401, "Invalid or expired authentication token");
    }
  },

  async getProfile(userId: string) {
    const user = await authRepository.findById(userId);

    if (!user) {
      throw new AppError(401, "User account no longer exists");
    }

    return user;
  },
};
