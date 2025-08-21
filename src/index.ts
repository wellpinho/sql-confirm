export function validateSQL(query: string): void {
  const normalized = query.trim().toUpperCase();

  // Se for DELETE ou UPDATE sem WHERE
  if (
    (normalized.startsWith("DELETE FROM") || normalized.startsWith("UPDATE")) &&
    !normalized.includes("WHERE") &&
    !normalized.includes("CONFIRM")
  ) {
    throw new Error(
      "⚠️ Operação bloqueada: DELETE/UPDATE sem WHERE. Use ... CONFIRM para confirmar."
    );
  }
}
