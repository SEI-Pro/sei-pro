/* Copia congelada do `setDataDocs` do SEI Pro (sei-functions-pro.js), so para o teste de equivalencia da arvore. */
function setDataDocs(htmlArvore, id_procedimento) {
    let listDocs = [];
    const lines = htmlArvore.split('\n');
    const pattern1 = /^Nos\[\d{1,}\] = new infraArvoreNo\("DOCUMENTO/i;
    const pattern2 = /^Nos\[\d{1,}\]\.src = 'controlador/i;

    lines.forEach((line) => {
        if (pattern1.test(line)) {
            const nrNo = line.substring(1, line.indexOf(']')).match(/\d{1,}/)[0];
            const props = line.slice(line.indexOf('(') + 1, line.lastIndexOf(')')).replaceAll(`"`, ``).replaceAll(`\\\\`).split(',');
            const split_doc = line.split('"');
            // O numero SEI e o ULTIMO parametro entre aspas do no. Indice fixo (25 no SEI 4/5) so valia para documento
            // ja visitado na sessao: o SEI 4.1/5 escreve "noVisitado" (com aspas) ou null (sem aspas) conforme
            // PROTOCOLOS_VISITADOS, e em documento nao visitado o numero cai no indice 23. Numa sessao nova o modelo do
            // Documentos em Lote ia com numero undefined ("Documento Base nao encontrado"). No SEI 3 o ultimo tambem e o 21.
            const numero_doc = split_doc[split_doc.length - 2];
            if (props[17]) { //documentos com vírgula têm quebra de linha por conta do split. Esta condição concatena as linhas quebradas
                listDocs.push({
                    nrNo,
                    nome: `${props[5]},${props[6]}`,
                    numero: numero_doc,
                    id_documento: split_doc[3],
                    cancelado: props[7].startsWith('Documento Cancelado') ? true : false,
                    externo: props[9].includes('documento_interno') || /email/i.test(split_doc[15]) ? false : true,
                    image: split_doc[15],
                    id_procedimento: id_procedimento
                });
            } else {
                listDocs.push({
                    nrNo,
                    nome: props[5],
                    numero: numero_doc,
                    id_documento: split_doc[3],
                    cancelado: props[6].startsWith('Documento Cancelado') ? true : false,
                    externo: props[9].includes('documento_interno') || /email/i.test(split_doc[15]) ? false : true,
                    image: split_doc[15],
                    id_procedimento: id_procedimento
                });
            }
        }
    });
    lines.forEach((line) => {   //Percorre o array novamente em busca dos links diretos para os documentos
        if (pattern2.test(line)) {
            const nrNo = line.substring(1, line.indexOf(']')).match(/\d{1,}/)[0];
            const src = line.substring(line.indexOf(`'`) + 1, line.lastIndexOf(`'`))
            const docMatched = listDocs.find((dataDoc) => dataDoc.nrNo === nrNo);
            listDocs[listDocs.indexOf(docMatched)] = { ...docMatched, src };
        }
    });
    return listDocs;
}

export { setDataDocs };
