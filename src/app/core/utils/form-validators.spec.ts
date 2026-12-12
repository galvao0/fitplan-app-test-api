import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { integer, notBlank, optionalHttpUrl } from './form-validators';

describe('notBlank', () => {
  it('rejeita texto em branco', () => {
    expect(notBlank(new FormControl('   '))).toEqual({ required: true });
  });

  it('aceita texto com conteúdo', () => {
    expect(notBlank(new FormControl('Supino'))).toBeNull();
  });
});

describe('integer', () => {
  it('aceita números inteiros', () => {
    expect(integer(new FormControl(10))).toBeNull();
  });

  it('rejeita números decimais', () => {
    expect(integer(new FormControl(10.5))).toEqual({ integer: true });
  });

  it('aceita campo vazio', () => {
    expect(integer(new FormControl(''))).toBeNull();
  });
});

describe('optionalHttpUrl', () => {
  it('aceita campo vazio', () => {
    expect(optionalHttpUrl(new FormControl(''))).toBeNull();
  });

  it('aceita URL http e https', () => {
    expect(optionalHttpUrl(new FormControl('https://exemplo.com/capa.jpg'))).toBeNull();
  });

  it('rejeita URL inválida', () => {
    expect(optionalHttpUrl(new FormControl('não é url'))).toEqual({ url: true });
  });
});
