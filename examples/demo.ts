import { validateSQL } from "../src";

function runQuery(query: string) {
  try {
    validateSQL(query);
    console.log("✅ Query permitida:", query);
  } catch (err) {
    console.error("❌ Erro:", (err as Error).message);
  }
}

// Testes
runQuery("DELETE FROM users"); // ❌ Bloqueado
runQuery("DELETE FROM users CONFIRM"); // ✅ Permitido
runQuery("UPDATE users SET active=false"); // ❌ Bloqueado
runQuery("UPDATE users SET active=false WHERE id=1"); // ✅ Permitido
