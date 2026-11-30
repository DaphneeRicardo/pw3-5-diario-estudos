import { HttpErrorResponse } from '@angular/common/http';

// Extrai a mensagem de erro enviada pelo backend (ou usa uma mensagem padrão).
export function mensagemDeErro(erro: unknown, padrao: string): string {
  if (erro instanceof HttpErrorResponse) {
    if (erro.status === 0) {
      return 'Não foi possível conectar ao servidor. Verifique se o backend está em execução.';
    }
    const mensagem = erro.error?.message;
    if (typeof mensagem === 'string' && mensagem.trim()) {
      return mensagem;
    }
  }
  return padrao;
}
