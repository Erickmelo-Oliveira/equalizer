import { NFeData, NFeProduto } from '../types';

function texto(pai: Element | undefined | null, tag: string): string {
  return pai?.getElementsByTagNameNS('*', tag)[0]?.textContent?.trim() ?? '';
}

function numero(valor: string): number {
  const n = parseFloat(valor);
  return Number.isFinite(n) ? n : 0;
}

export function lerNotaXml(conteudo: string): NFeData {
  const doc = new DOMParser().parseFromString(conteudo, 'application/xml');

  if (doc.getElementsByTagName('parsererror').length > 0) {
    throw new Error('Arquivo XML inválido.');
  }

  const detalhes = Array.from(doc.getElementsByTagNameNS('*', 'det'));
  if (detalhes.length === 0) {
    throw new Error('Nenhum item encontrado. Esse arquivo é um XML de nota fiscal?');
  }

  const codigosUsados = new Set<string>();

  const produtos: NFeProduto[] = detalhes.map((det, indice) => {
    const prod = det.getElementsByTagNameNS('*', 'prod')[0];
    const nItem = det.getAttribute('nItem') || String(indice + 1);

    // O código precisa ser único, porque a tela usa ele pra marcar cada item
    let codigo = texto(prod, 'cProd') || `ITEM-${nItem}`;
    if (codigosUsados.has(codigo)) codigo = `${codigo}-${nItem}`;
    codigosUsados.add(codigo);

    return {
      codigo,
      descricao: texto(prod, 'xProd'),
      ncm: texto(prod, 'NCM'),
      cfop: texto(prod, 'CFOP'),
      unidade: texto(prod, 'uCom'),
      quantidade: numero(texto(prod, 'qCom')),
      valorUnitario: numero(texto(prod, 'vUnCom')),
      valorTotal: numero(texto(prod, 'vProd')),
      origem: texto(det, 'orig'),
      cst: texto(det, 'CST') || texto(det, 'CSOSN'),
    };
  });

  const infNFe = doc.getElementsByTagNameNS('*', 'infNFe')[0];
  const ide = doc.getElementsByTagNameNS('*', 'ide')[0];
  const emit = doc.getElementsByTagNameNS('*', 'emit')[0];
  const total = doc.getElementsByTagNameNS('*', 'ICMSTot')[0];

  const chave =
    (infNFe?.getAttribute('Id') ?? '').replace(/^NFe/, '') ||
    texto(doc.documentElement, 'chNFe');
  const somaItens = produtos.reduce((soma, p) => soma + p.valorTotal, 0);

  return {
    chave,
    numero: texto(ide, 'nNF'),
    serie: texto(ide, 'serie'),
    dataEmissao: texto(ide, 'dhEmi') || texto(ide, 'dEmi'),
    cnpjEmitente: texto(emit, 'CNPJ'),
    nomeEmitente: texto(emit, 'xNome'),
    produtos,
    valorTotal: numero(texto(total, 'vNF')) || somaItens,
  };
}