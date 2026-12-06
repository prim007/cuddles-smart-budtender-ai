interface AccessChecks {
  verifyUser: (token: string) => Promise<{ userId: string | null; error: unknown }>;
  checkAdmin: (userId: string) => Promise<{ data: unknown; error: unknown }>;
}

/** Fail closed before quotas or private conversation reads. Never trust JWT claims locally. */
export async function authorizeReport(
  authorization: string | null,
  checks: AccessChecks,
): Promise<200 | 401 | 403> {
  const match = /^Bearer\s+(\S+)$/i.exec(authorization ?? "");
  if (!match) return 401;
  try {
    const verified = await checks.verifyUser(match[1]);
    if (verified.error || !verified.userId) return 401;
    const role = await checks.checkAdmin(verified.userId);
    return !role.error && role.data === true ? 200 : 403;
  } catch {
    return 403;
  }
}