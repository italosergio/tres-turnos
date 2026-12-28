export const TURNOS = [
  {
    id: 'amanhecer', romano: 'I', nome: 'Amanhecer', hora: 'saída 5h30', duracao: 'cerca de 4 horas',
    esforco: 'caminhada leve a moderada', img: '/images/amanhecer.webp',
    legenda: 'Fig. 1 — Campo de dunas e lagoa de chuva ao primeiro clarão, com buriti (Mauritia flexuosa) em primeiro plano.',
    resumo: 'Entrar no parque ainda no escuro e ver a primeira luz acender as lagoas, antes do calor e antes de qualquer outro grupo.',
    roteiro: [
      ['5h30', 'Busca na hospedagem em Barreirinhas e travessia até a entrada do parque'],
      ['6h', 'Subida da primeira duna a tempo do nascer do sol'],
      ['6h30', 'Caminhada guiada entre lagoas, com paradas para banho'],
      ['8h30', 'Café simples servido na sombra de um buritizal'],
      ['9h30', 'Retorno e desembarque na hospedagem'],
    ],
    nota: 'O turno de quem fotografa: luz rasante, sombras longas e a areia ainda fria sob os pés.',
  },
  {
    id: 'meio-dia', romano: 'II', nome: 'Meio-dia', hora: 'saída 9h', duracao: 'cerca de 5 horas',
    esforco: 'leve — maior parte de barco', img: '/images/rio.webp',
    legenda: 'Fig. 2 — Rio Preguiças entre manguezais, com garça-moura (Ardea cocoi) e canoa de pescadores.',
    resumo: 'Trocar a areia pela água: navegar o Rio Preguiças, observar aves no mangue e almoçar em comunidade ribeirinha.',
    roteiro: [
      ['9h', 'Embarque no porto de Barreirinhas, coletes para todos'],
      ['9h40', 'Navegação com paradas para observação de aves e macacos'],
      ['11h', 'Banho em igarapé de água doce e sombra de buritizal'],
      ['12h', 'Almoço em comunidade ribeirinha (valor à parte, combinado antes)'],
      ['14h', 'Retorno pelo rio e desembarque no porto'],
    ],
    nota: 'O turno de quem quer sombra: o sol a pino fica do lado de fora da copa das árvores.',
  },
  {
    id: 'entardecer', romano: 'III', nome: 'Entardecer', hora: 'saída 15h30', duracao: 'cerca de 4 horas',
    esforco: 'caminhada leve a moderada', img: '/images/entardecer.webp',
    legenda: 'Fig. 3 — Caminhantes sobre a crista da duna ao pôr do sol, lagoas ao fundo.',
    resumo: 'O clássico bem feito: banho de lagoa com a luz caindo e o pôr do sol do alto da duna, sem pressa de voltar.',
    roteiro: [
      ['15h30', 'Busca na hospedagem e entrada no parque em veículo 4×4'],
      ['16h15', 'Caminhada curta até as lagoas mais cheias da estação'],
      ['17h', 'Banho e tempo livre, com o guia por perto'],
      ['17h45', 'Subida para o pôr do sol e descida com lanternas'],
      ['19h30', 'Retorno e desembarque na hospedagem'],
    ],
    nota: 'O turno de quem chega de viagem: dá tempo de almoçar, descansar e ainda ver o parque dourado.',
  },
]

export const INCLUSO = [
  ['Busca e retorno', 'na hospedagem, dentro de Barreirinhas'],
  ['Guia local credenciado', 'durante todo o turno'],
  ['Veículo 4×4 ou barco', 'conforme o turno escolhido'],
  ['Água mineral gelada', 'à vontade durante o passeio'],
  ['Coletes salva-vidas', 'no turno do rio, para todos'],
  ['Lanternas', 'no retorno do entardecer'],
]

export const ESTACOES = [
  ['Jan — Mai', 'Chuvas', 'As lagoas enchem; rio cheio e verde por todo lado. Saídas podem mudar de horário conforme o tempo do dia.'],
  ['Jun — Ago', 'Águas altas', 'Lagoas no auge, céu limpo na maior parte dos dias. É a época mais procurada — reserve com antecedência.'],
  ['Set — Nov', 'Seca', 'Lagoas menores e mais rasas, vento constante e pôr do sol limpo. O turno do rio ganha destaque.'],
  ['Dez', 'Primeiras chuvas', 'O parque começa a se refazer; cada semana muda a paisagem. Pergunte como estão as lagoas na sua data.'],
]

export const PERGUNTAS = [
  ['Preciso saber nadar?', 'Não. Nas lagoas o banho é em água rasa e o guia indica onde entrar; no rio, todos usam colete. Quem preferir fica na margem, na sombra.'],
  ['Crianças podem ir?', 'Podem, acompanhadas de um responsável. Avise a idade na reserva para ajustarmos ritmo, colete e paradas.'],
  ['E se chover no dia?', 'Chuva passageira não cancela: o parque fica ainda mais bonito. Com tempo fechado ou condição insegura, remarcamos ou devolvemos o sinal — combinado antes, por escrito no WhatsApp.'],
  ['Posso fazer dois turnos no mesmo dia?', 'Pode — amanhecer + entardecer é a combinação mais pedida, com descanso no meio do dia. Monte os dois na mesma conversa.'],
  ['O que devo levar?', 'Roupa de banho por baixo, toalha, protetor solar, chapéu, chinelo e uma garrafa. A lista completa está na seção de preparo, logo acima.'],
  ['Como pago?', 'Valor sob consulta, conforme turno, data e tamanho do grupo. Confirmamos tudo no WhatsApp antes de qualquer pagamento.'],
]
