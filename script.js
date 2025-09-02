  // Atualizar o array para armazenar URLs de imagens
  let imagens = [
    'https://s2-receitas.glbimg.com/2cnKTPKv-X9EXGrwRcH264nioDs=/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2025/7/a/jwmNsPTP2mFc47s4L0tg/bife-ao-molho-acebolado-com-tomate.jpg',
    'https://gourmetjr.com.br/wp-content/uploads/2018/03/JPEG-image-B6230B799E47-1_1170x600_acf_cropped_490x292_acf_cropped-1280x720.jpeg',
    'https://conteudo.imguol.com.br/c/entretenimento/ee/2017/12/15/prato-saudavel-arroz-feijao-salada-frango-1513356794627_v2_450x450.jpg',
    'https://blog-parceiros.ifood.com.br/wp-content/uploads/2025/04/pratos-de-comida-chique.jpg',
    'https://www.receitasdecomidas.com.br/wp-content/uploads/2019/08/receitas-de-doces-Pudim-de-micro-ondas.jpg'
];
let indiceAtual = 0;

// Atualizando a função para alternar entre os URLs de imagens
function trocarImagem(imagem) {
    document.getElementById('imagem-display').src = imagem;
}

function mudarImagem(direcao) {
    indiceAtual = (indiceAtual + direcao + imagens.length) % imagens.length;
    document.getElementById('imagem-display').src = imagens[indiceAtual];
}