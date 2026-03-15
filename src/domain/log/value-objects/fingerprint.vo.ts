import { createHash } from 'crypto';

/**
 * Value Object: Fingerprint
 * Representa a "impressão digital" de um erro, usada para agrupar erros semelhantes.
 * A fingerprint é gerada a partir da mensagem de erro normalizada, removendo informações voláteis.
 */
export class Fingerprint {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Fingerprint cannot be empty');
    }
    this.value = value;
  }

  /**
   * Factory method: Gera fingerprint a partir de um erro normalizado.
   * 
   * @param errorMessage string
   * @param errorType string|null
   * @returns Fingerprint
   */
  static create(errorMessage: string, errorType?: string): Fingerprint {
    const normalized = Fingerprint.normalize(errorMessage, errorType);
    const hash = createHash('sha256').update(normalized).digest('hex');
    return new Fingerprint(hash);
  }
  /**
   * Normaliza a mensagem de erro removendo informações voláteis como números de linha, timestamps e IDs.
   * 
   * @param message string
   * @param type string
   * @returns string
   */
  private static normalize(message: string, type?: string): string {
    let normalized = message.replace(/:\d+:\d+/g, '');
    
    normalized = normalized.replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/g, '');
    
    normalized = normalized.replace(/[a-f0-9]{36}/gi, 'UUID');
    
    return type ? `${type}::${normalized}` : normalized;
  }

  getValue(): string {
    return this.value;
  }

  equals(other: Fingerprint): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}