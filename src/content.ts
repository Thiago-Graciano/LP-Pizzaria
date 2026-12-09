// Todo o texto, preço e contato da página fica aqui. Para mudar a LP, comece por este arquivo.
import diavola from './assets/images/diavola.webp'
import forno from './assets/images/forno.webp'
import funghi from './assets/images/funghi.webp'
import farinha from './assets/images/ingredientes/farinha.webp'
import manjericao2 from './assets/images/ingredientes/manjericao-2.webp'
import manjericao3 from './assets/images/ingredientes/manjericao-3.webp'
import manjericao from './assets/images/ingredientes/manjericao.webp'
import mucarela2 from './assets/images/ingredientes/mucarela-2.webp'
import mucarela3 from './assets/images/ingredientes/mucarela-3.webp'
import mucarela from './assets/images/ingredientes/mucarela.webp'
import tomate2 from './assets/images/ingredientes/tomate-2.webp'
import tomate3 from './assets/images/ingredientes/tomate-3.webp'
import tomate from './assets/images/ingredientes/tomate.webp'
import margherita from './assets/images/margherita.webp'
import marinara from './assets/images/marinara.webp'
import nera from './assets/images/nera.webp'
import pizza from './assets/images/pizza.webp'
import quattro from './assets/images/quattro-formaggi.webp'

export const brand = {
  name: 'Forno Nero',
  whatsapp: '5500000000000', // trocar pelo número real da pizzaria (só dígitos, com DDI e DDD)
}

export const nav = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'O forno', href: '#forno' },
  { label: 'Como pedir', href: '#pedir' },
  { label: 'Endereço', href: '#contato' },
]

export const hero = {
  lead: 'Pizza napolitana assada em 90 segundos no forno a lenha. Massa de 48 horas e ingredientes que dá para contar nos dedos.',
  hours: 'Terça a domingo, 18h às 23h30',
  pizza,
  outroTitle: 'Quatro ingredientes. Nenhum atalho.',
}

/**
 * Ingredientes em PNG/WebP com fundo transparente (recortados por tools/recortar_ingredientes.py).
 * `size` é a largura no hero (px) e `at` a posição no palco, em % da largura e altura.
 */
export const ingredients = [
  { name: 'Massa de 48 horas', text: 'Fermentação natural lenta. Leve, com a borda cheia de bolhas.', side: 'left', image: farinha, size: 180, at: [14, 23] },
  { name: 'Tomate pelado italiano', text: 'Amassado à mão, só com sal. Nada de molho pronto.', side: 'left', image: tomate, size: 120, at: [14, 84] },
  { name: 'Fior di latte', text: 'Muçarela fresca feita toda manhã por um laticínio da região.', side: 'right', image: mucarela, size: 150, at: [86, 23] },
  { name: 'Manjericão da horta', text: 'Colhido no dia e colocado depois que a pizza sai do forno.', side: 'right', image: manjericao2, size: 140, at: [86, 84] },
] as const

/** Peças extras para a "chuva" de ingredientes do fim da página. */
export const ingredientPieces = { farinha, tomate, tomate2, tomate3, mucarela, mucarela2, mucarela3, manjericao, manjericao2, manjericao3 }

export const menu = {
  title: 'Cardápio curto\ne bem feito.',
  lead: 'Seis sabores fixos e uma pizza da estação que muda todo mês. Todas com 35 cm e 8 fatias.',
  hint: 'Passe o mouse sobre um sabor para ver a pizza saindo do forno.',
  // `video` fica vazio até o cliente mandar os vídeos curtos (MP4 de 4 s, sem som). Até lá, mostra a foto.
  items: [
    { name: 'Margherita', price: 62, text: 'Tomate, fior di latte, manjericão e azeite.', preview: margherita, video: '' },
    { name: 'Marinara', price: 52, text: 'Tomate, alho, orégano e azeite. Sem queijo.', preview: marinara, video: '' },
    { name: 'Diavola', price: 72, text: 'Tomate, fior di latte e salame picante calabrês.', preview: diavola, video: '' },
    { name: 'Quattro Formaggi', price: 78, text: 'Fior di latte, gorgonzola, parmesão e provolone defumado.', preview: quattro, video: '' },
    { name: 'Funghi', price: 74, text: 'Creme de cogumelos, fior di latte e tomilho fresco.', preview: funghi, video: '' },
    { name: 'Nera', price: 84, text: 'Massa com carvão vegetal, burrata, tomate confitado e pesto.', preview: nera, video: '', house: true },
  ],
}

export const oven = {
  title: '485 °C.\n90 segundos.',
  text: 'O forno a lenha foi montado tijolo por tijolo por um artesão de Nápoles. Lá dentro, a pizza assa em um minuto e meio: a borda estufa, ganha as manchas escuras e o miolo continua macio.',
  quote: 'Se a massa não descansou 48 horas, ela não entra no forno.',
  author: 'Giovanni Lucca, pizzaiolo',
  image: forno,
  imageAlt: 'Forno a lenha de tijolos com chamas e uma pizza assando',
}

export const order = {
  title: 'Do forno para\nonde você estiver.',
  lead: 'Escolha como prefere comer. O preço é o mesmo no salão, na retirada ou no delivery.',
  options: [
    { name: 'Delivery', meta: 'Até 40 min', text: 'Pedido pelo WhatsApp e entrega quentinha num raio de 6 km.', cta: 'Pedir pelo WhatsApp', message: 'Oi! Quero fazer um pedido para entrega.' },
    { name: 'Retirada', meta: 'Pronta em 20 min', text: 'Peça antes e retire no balcão com 10% de desconto.', cta: 'Pedir para retirar', message: 'Oi! Quero fazer um pedido para retirar.' },
    { name: 'Salão', meta: 'A partir das 18h', text: 'Mesas de terça a domingo. Grupos acima de 6 pessoas com reserva.', cta: 'Reservar mesa', message: 'Oi! Quero reservar uma mesa.' },
  ],
}

export const reviews = {
  title: 'Quem prova,\nvolta.',
  items: [
    { text: 'A borda é a melhor parte. Leve, crocante por fora e macia por dentro. Virou nosso programa de sexta.', name: 'Mariana T.' },
    { text: 'Pedi a Nera por curiosidade e agora não peço outra. A burrata chega inteira, mesmo no delivery.', name: 'Diego F.' },
    { text: 'Atendimento rápido e a pizza chegou em 30 minutos. Dá para ver que é feita com cuidado.', name: 'Sônia R.' },
  ],
}

export const cta = {
  title: 'Hoje tem\npizza?',
  text: 'O forno acende às 17h. Faça o pedido pelo WhatsApp ou reserve uma mesa para hoje à noite.',
  info: ['Rua Benjamin Constant, 410', 'Terça a domingo, das 18h às 23h30'],
}

export const footer = {
  columns: [
    { title: 'Pizzaria', items: ['Cardápio', 'O forno', 'Como pedir'] },
    { title: 'Contato', items: ['WhatsApp', 'Instagram', 'iFood'] },
    { title: 'Horário', items: ['Terça a domingo', '18h às 23h30'] },
  ],
  legal: '© 2026 Forno Nero Pizzaria Napolitana. Projeto conceitual de portfólio.',
}
