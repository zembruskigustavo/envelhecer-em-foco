import images from './storyImages.json';
import type { StoryPhoto } from '../types';

// Cada identificador acompanha a numeração do arquivo original.
// Os textos narrativos em caption complementam as descrições visuais em alt.
const editorial: Record<string, Pick<StoryPhoto, 'alt' | 'caption'>> = {
  'zelia-01': {
    alt: 'Zélia, de jaleco branco, conversa com um homem sentado na sala.',
    caption: 'Ao entrar na unidade de saúde, à procura da dona Zélia, ouvi risos. Ao chegar à sala, lá estava ela, de jaleco branco, em meio a um atendimento. Foi assim que nos recebeu: com braços abertos, olhos curiosos e conversas empolgadas.',
  },
  'zelia-02': {
    alt: 'Detalhe das mãos de Zélia cruzadas sobre o jaleco branco.',
    caption: 'Ao ouvi-la falar sobre a profissão, descobri que o caminho até aquele jaleco branco começou a ser traçado perto dos 40 anos. Natural de Irani, Zélia Deola Kuhn iniciou sua formação como auxiliar de enfermagem. Depois, prestou concurso público e passou a trabalhar na área da saúde em Chapecó.',
  },
  'zelia-03': {
    alt: 'Zélia se inclina junto a um homem sentado, com as mãos sobre o braço dele.',
    caption: 'As estradas também fizeram parte da história de Zélia. Mesmo com a rotina de trabalho na enfermagem, ela encontrava nas folgas oportunidades de acompanhar o marido caminhoneiro. “Dava uma viajada, uma espairecida”, relembra.',
  },
  'zelia-04': {
    alt: 'Zélia olha para o computador, com o rosto parcialmente encoberto pelo monitor.',
    caption: 'Quem um dia precisou de incentivo para estudar tornou-se incentivadora das duas filhas. Zélia abriu mão da oportunidade de cursar enfermagem na faculdade para ajudar a cuidar do neto enquanto a filha estudava. “Eu disse pra elas: estuda. [...] E até agora ainda pego no pé.”',
  },
  'zelia-05': {
    alt: 'Detalhe da mão de Zélia apoiada em um móvel metálico.',
    caption: 'Presente na Cidade do Idoso desde 2011, Zélia divide sua rotina entre atendimentos e outras funções na unidade de saúde. Durante nossa conversa, algumas pessoas procuraram atendimento. Com tranquilidade, ela as orientou a aguardar sentadas. Em voz baixa, Zélia me explicou que era preciso descansar um pouco antes de aferir a pressão arterial.',
  },
  'zelia-06': {
    alt: 'Zélia sentada à mesa, com papéis e uma caneta à sua frente.',
    caption: 'Aos 71 anos, envelhecer nunca foi uma preocupação para Zélia. Ao falar sobre a passagem do tempo, não encontrei receio em suas palavras, mas uma forte ligação com a espiritualidade e a própria existência.',
  },
  'jaime-01': {
    alt: 'Detalhe da boina cinza e dos óculos de Jaime.',
    caption: '“Cheguei em Chapecó sem dinheiro, sem nada, só vontade de trabalhar.” Natural de Guaporé, no Rio Grande do Sul, Jaime Constante Zuffo chegou à cidade na década de 1970, com um emprego garantido.',
  },
  'jaime-02': {
    alt: 'Jaime e Dayan Moratelli posam lado a lado e sorriem.',
    caption: 'Foi por indicação de Dayan Moratelli, coordenador da Cidade do Idoso, que conheci Jaime. De poucas palavras e jeito discreto, não hesitou em se colocar à disposição para compartilhar sua história.',
  },
  'jaime-03': {
    alt: 'Jaime, de camisa xadrez, em pé junto a um grupo e a um homem de vestes brancas.',
    caption: 'Por indicação da filha, Jaime passou a frequentar a Cidade do Idoso há cerca de sete anos. Em uma das visitas para a produção do fotodocumentário, encontrei-o participando de uma celebração religiosa. O espaço também faz parte de sua rotina por meio de outras atividades e momentos de convivência.',
  },
  'jaime-04': {
    alt: 'Detalhe do relógio de pulso de Jaime junto à manga da camisa xadrez.',
    caption: 'Foram mais de três décadas dedicadas ao trabalho. Mestre de obras, Jaime passou parte da vida entre construções e o Frigorífico Chapecó. Hoje, ao falar sobre a profissão, resume: “Eu sou mestre de obras, era mestre de obras, agora não sou mais nada.”',
  },
  'jaime-05': {
    alt: 'Jaime, de boina cinza, segura um prato junto ao balcão de refeições.',
    caption: 'Desde 30 de março de 1946, o tempo acompanha a história de Jaime, que não imaginava que os anos passariam tão rápido. Ainda assim, encara a velhice com naturalidade: “Não é pra ter medo, tem que enfrentar a vida!”',
  },
  'jaime-06': {
    alt: 'Detalhe do rosto de Jaime, com óculos e bigode.',
    caption: '— E sonhos, o senhor tinha muitos sonhos?\n“Nunca pensei em ficar rico. Um sonho meu era passar uma vida boa e dar sustento pra minha família.”\n\n— E cumpriu?\n“Cumpri, graças a deus, amém! E tô cumprindo ainda, tô cumprindo pros meus netos.”',
  },
  'dorotilde-01': {
    alt: 'Dorotilde olha por cima do ombro, usando óculos de armação escura e casaco preto.',
    caption: 'Quando encontrei Dorotilde, ela estava na cancha de bocha, assistindo aos amigos jogarem. Ao me ver com a câmera, perguntou o que eu estava fazendo. Depois que expliquei sobre o trabalho e a convidei para uma conversa, não foi preciso convencê-la a participar.',
  },
  'dorotilde-02': {
    alt: 'Detalhe de uma mão estendida, com bolas sobre a pista ao fundo.',
    caption: 'As jogadas de Dorotilde já ultrapassaram as canchas de Chapecó. Praticante de bocha há anos, já fez de Xanxerê, Quilombo e outras cidades da região palcos de suas partidas.',
  },
  'dorotilde-03': {
    alt: 'Dorotilde se inclina para colocar uma bola na pista.',
    caption: 'Há três anos, Dorotilde encontrou na Cidade do Idoso mais um espaço para manter sua rotina ativa. Além da bocha, pratica hidroginástica e frequenta a academia. “Conheci porque as pessoas comentavam que era bom. Venho entre duas e três vezes na semana.”',
  },
  'dorotilde-04': {
    alt: 'Dorotilde sorri ao lado de uma mulher e de um homem.',
    caption: 'Quando pedi para fotografá-la, Dorotilde chamou dois amigos que estavam próximos para participarem do registro. Durante nossa conversa, já havia comentado ter muitas amizades. Também disse que não costuma gostar de aparecer em fotos. Gostou do retrato.',
  },
  'dorotilde-05': {
    alt: 'Dorotilde, de óculos e blusa marrom, olha para baixo.',
    caption: 'Natural de Porto União (SC), a técnica de enfermagem aposentada dedicou 29 anos à profissão. Dorotilde chegou a Chapecó em 1980, acompanhando o marido, policial. É mãe de dois filhos e avó de uma neta.',
  },
  'dorotilde-06': {
    alt: 'Vista de trás dos cabelos grisalhos e do casaco de Dorotilde.',
    caption: 'Hoje, aos 69 anos, Dorotilde conta que não costumava pensar em como seria envelhecer. Com o passar dos anos, foi se adaptando às mudanças. Segue fazendo o que gosta. A idade não define sua maneira de viver.',
  },
  'luiz-01': {
    alt: 'Retrato aproximado do rosto de Luiz sorrindo.',
    caption: '— Como que é seu nome completo?\n“Vou falar baixo, tá? Sabe por quê? Porque se eu falar o nome alto, vem a polícia e me prende. Porque o nome dessa outra pessoa é Luiz Fernando da Costa — o Fernandinho Beira-Mar. E o meu nome é Luiz Fernando Costa.”',
  },
  'luiz-02': {
    alt: 'Luiz sorri e acena com a mão levantada no salão da Cidade do Idoso.',
    caption: 'Foi por incentivo de uma namorada que Luiz começou a frequentar a Cidade do Idoso. Diante dos convites, respondia: “Um dia eu vou, um dia eu vou, um dia eu vou.” Até que resolveu conhecer o espaço, fez seu cadastro e passou a frequentar diariamente.',
  },
  'luiz-03': {
    alt: 'Luiz, com camiseta da Cidade do Idoso, sentado à mesa com um prato de comida.',
    caption: 'Luiz nasceu em Videira (SC), em 18 de maio de 1965. Trabalhou durante 14 anos na empresa Zaeli e, mesmo aposentado, conta que continua trabalhando com investimentos. “Eu gosto de trabalhar, não gosto de ficar em casa.”',
  },
  'luiz-04': {
    alt: 'Detalhe do rosto de Luiz, com o olhar voltado para o lado.',
    caption: 'Aos 61 anos, Luiz encara o envelhecimento com bom humor. Quando perguntei o que diria às pessoas que têm medo de envelhecer, sua resposta foi rápida: “Aceitem a realidade que dói menos.” E ainda completou: “Eu tô com 16 anos hoje. É 61, mas pra mim, eu tenho dezesseis.”',
  },
  'luiz-05': {
    alt: 'Luiz faz uma oração antes da refeição.',
    caption: 'Luiz diz ter poucos amigos, mas bons — alguns, inclusive, só conhece através da tela. “Fico aqui nesse cantinho aqui, e não me misturo.” (Luiz sempre senta no mesmo lugar no centro de eventos da Cidade do Idoso).',
  },
};

export function getStoryPhotos(participant: keyof typeof images): StoryPhoto[] {
  return images[participant].map((image) => ({
    ...image,
    alt: editorial[image.id]?.alt ?? 'Fotografia da Cidade do Idoso, em Chapecó.',
    caption: editorial[image.id]?.caption ?? '',
  }));
}
