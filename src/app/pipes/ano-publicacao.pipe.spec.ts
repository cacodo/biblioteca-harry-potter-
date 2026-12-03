import { AnoPublicacaoPipe } from './ano-publicacao.pipe';

describe('AnoPublicacaoPipe', () => {
  const pipe = new AnoPublicacaoPipe();

  // Datas exatamente como a PotterAPI as devolve (verificado em /en/books).
  const datasDaApi: Array<[string, string]> = [
    ['Jun 26, 1997', '1997'],
    ['Jul 2, 1998', '1998'],
    ['Jul 8, 1999', '1999'],
    ['Jul 8, 2000', '2000'],
    ['Jun 21, 2003', '2003'],
    ['Jul 16, 2005', '2005'],
    ['Jul 21, 2007', '2007'],
    ['Jul 30, 2016', '2016'],
  ];

  it.each(datasDaApi)('extrai o ano de "%s"', (data, ano) => {
    expect(pipe.transform(data)).toBe(ano);
  });

  it('funciona com outros formatos de data', () => {
    expect(pipe.transform('1997-06-26')).toBe('1997');
    expect(pipe.transform('26/06/1997')).toBe('1997');
    expect(pipe.transform('1997')).toBe('1997');
  });

  it('não confunde o dia com o ano', () => {
    expect(pipe.transform('Dec 12, 2012')).toBe('2012');
  });

  it('retorna um traço quando não há ano', () => {
    expect(pipe.transform('')).toBe('—');
    expect(pipe.transform(null)).toBe('—');
    expect(pipe.transform(undefined)).toBe('—');
    expect(pipe.transform('data inválida')).toBe('—');
    expect(pipe.transform('12345')).toBe('—');
  });
});
