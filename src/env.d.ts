/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  interface Locals {
    adminSession: {
      sub: string;
      csrf: string;
      iat: number;
      exp: number;
    } | null;
  }
}
