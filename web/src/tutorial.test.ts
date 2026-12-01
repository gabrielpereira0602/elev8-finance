import { describe, expect, it } from 'vitest';
import { parse, type AccountRef, type CategoryRef } from './parser';

const accounts: AccountRef[] = [{ id: 'nu', name: 'Nubank', kind: 'credit' }, { id: 'pix', name: 'Conta Inter', kind: 'checking' }];
const names: Array<[string, CategoryRef['group']]> = [['Alimentação em casa', 'need'], ['Comida fora', 'want'], ['Transporte', 'need'], ['Compras', 'want'], ['Saúde', 'need'], ['Assinaturas', 'want'], ['Lazer', 'want'], ['Salário', 'income'], ['Renda extra', 'income']];
const categories: CategoryRef[] = names.map(([name, group]) => ({ id: name, name, group }));
const today = new Date(2026, 11, 18);
const p = (s: string) => parse(s, accounts, categories, today);

// Every example shown in the "Como usar" screen must work exactly as the tutorial promises.
describe('exemplos do tutorial', () => {
  it('Mercado 85 no Nubank', () => { const d = p('Mercado 85 no Nubank'); expect(d.amount_cents).toBe(8500); expect(d.account_id).toBe('nu'); expect(d.kind).toBe('expense'); });
  it('Pizza 60 ontem', () => { const d = p('Pizza 60 ontem'); expect(d.amount_cents).toBe(6000); expect(d.purchase_date).toBe('2026-12-17'); });
  it('Tênis 300 em 3x no Nubank', () => { const d = p('Tênis 300 em 3x no Nubank'); expect(d.amount_cents).toBe(30000); expect(d.installments).toBe(3); expect(d.account_id).toBe('nu'); });
  it('Recebi 2000 salário', () => { const d = p('Recebi 2000 salário'); expect(d.amount_cents).toBe(200000); expect(d.kind).toBe('income'); });
  it('Guardei 100', () => { const d = p('Guardei 100'); expect(d.amount_cents).toBe(10000); expect(d.kind).toBe('saving'); });
  it('fala: farmácia quarenta reais', () => { const d = p('farmácia quarenta reais'); expect(d.amount_cents).toBe(4000); });
});
