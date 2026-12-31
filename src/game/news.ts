// 📰 Novidades do app, shown once each on the 📢 Quadro de avisos. Add a line here in the PR that
// brings something the traveler should know about: new packs or challenges, and technical changes
// they will notice. Newest last; ids never change.

import { isEnglish } from '../language.ts'
import type { Notice } from './notices.ts'

export interface NewsItem {
  id: string
  /** The app version that brought it (src/version.ts). */
  version: string
  icon: string
  title: string
  text: string
  action?: { label: string; to: string }
}

export const NEWS: NewsItem[] = [
  { id: 'notice-board', version: '1.123', icon: '📢', title: 'Chegou o Quadro de avisos',
    text: 'Aqui aparece o que abriu na viagem, o que está esperando por você e as novidades do app. Toque em OK para tirar um aviso.' },
  { id: 'update-notice', version: '1.124', icon: '🆙', title: 'Atualizar na hora',
    text: 'Quando sair uma versão nova do app, o quadro avisa e um toque em Atualizar agora já coloca ela para funcionar, sem perder nada.' },
  { id: 'dashboard-grades-calendar', version: '1.131', icon: '📊', title: 'Dashboard mais completo',
    text: 'Em 🎯 Acertos, suas notas no histórico × nos últimos 30 dias de estudo. Em 🔥 Constância, o calendário das últimas 12 semanas, a maior sequência, os estepes e os dias de hotel.',
    action: { label: 'Ver o Dashboard', to: '/painel' } },
  { id: 'glovebox-trips', version: '1.134', icon: '🧤', title: 'Diário em baralhos',
    text: 'As palavras do Diário agora viram baralhos do 🧤 Porta-luvas, no Painel. Em 🛣️ Fazer um passeio, um texto ou PDF em inglês vira baralhos sobre o assunto.',
    action: { label: 'Abrir o Diário', to: '/diario' } },
  { id: 'button-order', version: '1.159', icon: '🎛️', title: 'Botões na sua ordem',
    text: 'Na 🚗 Autoescola e no 🎛️ Painel, segure um botão e arraste para deixar no topo o que você mais usa.' },
  { id: 'card-picture', version: '1.166', icon: '📷', title: 'Sua imagem no card',
    text: 'Palavra difícil de memorizar? Ponha uma imagem sua no card, na 🖌️ Funilaria ou na 🔧 Oficina. Ela aparece ao lado da palavra depois que você responde.',
    action: { label: 'Abrir a Funilaria', to: '/funilaria' } },
  { id: 'dictation-free-page', version: '1.202', icon: '🎧', title: 'Treino livre do Ditado com filtros',
    text: 'O treino livre do Ditado ganhou página própria, com os filtros das Revisões, o Tipo de frase e o Só as que mais errei. O botão fica no topo da trilha.',
    action: { label: 'Abrir o Ditado', to: '/ditado' } },
  { id: 'share-decks', version: '1.206', icon: '📤', title: 'Compartilhe seus baralhos',
    text: 'Um baralho do 🧤 Porta-luvas agora vira um arquivo para mandar a um amigo. Quem recebe carrega em 📓 Diário → 📂 Carregar baralho recebido.',
    action: { label: 'Abrir o Porta-luvas', to: '/porta-luvas' } },
  { id: 'own-cards-in-tests', version: '1.264', icon: '🖌️', title: 'Seu card também nas provas',
    text: 'O significado e as frases que você mudou na Funilaria agora valem nos chefões e nas outras provas. Só não dá para salvar um significado que tenha a resposta.',
    action: { label: 'Abrir a Funilaria', to: '/funilaria' } },
  { id: 'whoami-picture', version: '1.266', icon: '📷', title: 'Sua imagem nas cartas do jogo',
    text: 'No 🕵️ jogo de adivinhar, vire a carta e coloque uma foto que ajude a memorizar. Ela nunca aparece durante as pistas.' },
  { id: 'boss-medals', version: '1.268', icon: '🥈', title: 'A viagem anda com prata e bronze', text: 'Com 50% no chefão a viagem segue até a Aduana; com 30%, no máximo 2 cidades. O 🏆 continua em 70%, e o próximo trecho pede 🏆 em todas as cidades.', action: { label: 'Ver no roteiro ›', to: '/mapa' } },
  { id: 'trip-insurance', version: '1.270', icon: '🛡️', title: 'Sua viagem mais protegida', text: 'O app agora guarda sozinho as últimas cópias da viagem, e trocar de viagem tem volta. Em Ajustes → 🛡️ Seguro da viagem, confira a cidade e o último estudo do que está guardado.', action: { label: 'Ver em Ajustes ›', to: '/ajustes' } },
  { id: 'drive-joins', version: '1.271', icon: '☁️', title: 'O Google Drive junta os seus progressos',
    text: 'Estudou no celular e no computador? O app soma os dois, sem você escolher um lado, e dá para desfazer. O Drive agora abre desde o começo da viagem.',
    action: { label: 'Ir para o seguro', to: '/ajustes' } },
  { id: 'boss-rounds', version: '1.273', icon: '⚔️', title: 'Chefões do B1 e B2 em 2 rounds', text: 'Agora são 14 palavras escritas e depois a conversa, cada parte valendo metade da nota. As suas medalhas e notas antigas continuam iguais.', action: { label: 'Ver no roteiro ›', to: '/mapa' } },
  ...(isEnglish ? [{ id: 'ai-cards', version: '1.300', icon: '🧠', title: 'Complete seus cards com IA', text: 'O app escreve o pedido, a IA que você já usa preenche até 30 cards e você confere antes de guardar. Está em 📥 Completar palavras e no 🛣️ Passeio.', action: { label: 'Abrir o Diário', to: '/diario' } }] : []),
  ...(isEnglish ? [{ id: 'ai-song', version: '1.301', icon: '🧠', title: 'IA também nas suas músicas', text: 'No 📻 Rádio, a IA que você usa preenche as palavras que você escolheu. Vão só as palavras, nunca a letra.', action: { label: 'Abrir o Rádio', to: '/radio' } }] : []),
  { id: 'illustrated-map', version: '1.302', icon: '🗺️', title: 'A viagem ganhou um mapa ilustrado', text: 'Toque em Mapa e veja o motorhome, as cidades e os chefões desenhados. Escolha também quem vai na viagem: motorista, copiloto e até dois pets, em Ajustes. O seu progresso continua igual.', action: { label: 'Abrir o mapa ›', to: '/mapa-ilustrado' } },
  { id: 'shop-65', version: '1.302', icon: '🏪', title: '65 novidades na lojinha', text: 'São 58 pacotes de palavras, como Casa, Viagem, Trabalho e Bíblia, e 7 baralhos para adivinhar países, capitais e livros.', action: { label: 'Ver a lojinha ›', to: '/loja' } },
  { id: 'british-trip', version: '1.302', icon: '🎡', title: 'Novo roteiro: Mundo britânico', text: 'Outras 80 cidades, até Londres, com o mesmo progresso: palavras, km, ⛽ e sequência. A viagem até Nova York fica guardada onde você parou. Troque em Ajustes → 🧭 Roteiro da viagem.', action: { label: 'Ver em Ajustes ›', to: '/ajustes' } },
]

/** The version a traveler starts reading news from: someone already traveling before the board sees its news. */
export const NEWS_BEFORE_BOARD = '1.122'

/** Compares "1.9" and "1.123" as versions, not as text. */
export function versionAfter(a: string, b: string): boolean {
  const [a1, a2 = 0] = a.split('.').map(Number)
  const [b1, b2 = 0] = b.split('.').map(Number)
  return a1 !== b1 ? a1 > b1 : a2 > b2
}

/** The news newer than `from`, as notices. */
export function newsNotices(from: string, news: NewsItem[] = NEWS): Notice[] {
  return news.filter((n) => versionAfter(n.version, from)).map((n) => ({
    id: `news:${n.id}`, group: 'news', icon: n.icon, title: n.title, text: n.text, action: n.action, tag: `v${n.version}`,
  }))
}
