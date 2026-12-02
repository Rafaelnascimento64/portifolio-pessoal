export type LinkProjeto = { label: string; url: string; icon: string }

export type Projeto = {
  semestre: string
  titulo: string
  descricao: string
  tecnologias: string[]
  imagem?: string
  links: LinkProjeto[]
}

const gh = (repo: string, label: string, dono = 'GuilhermeRocha0'): LinkProjeto => ({
  label,
  url: `https://github.com/${dono}/${repo}`,
  icon: 'ri-github-line',
})
const video = (id: string): LinkProjeto => ({
  label: 'Vídeo',
  url: `https://www.youtube.com/watch?v=${id}`,
  icon: 'ri-youtube-line',
})

export const projetos: Projeto[] = [
  {
    semestre: '1º Semestre',
    titulo: 'Buku',
    descricao: 'Plataforma web de incentivo à leitura através da troca e empréstimo colaborativo de livros entre usuários.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    imagem: 'projetos/buku.png',
    links: [gh('1Buku.com', 'Repositório')],
  },
  {
    semestre: '2º Semestre',
    titulo: 'Horizon',
    descricao: 'Plataforma para conscientização e facilitação da doação de sangue, conectando doadores e hospitais.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
    imagem: 'projetos/horizon.png',
    links: [gh('Horizon', 'Repositório'), video('BY7YsHAX4zE')],
  },
  {
    semestre: '3º Semestre',
    titulo: 'Petshop da Carla',
    descricao: 'Sistema para petshop com cadastro de pets, agendamento de serviços e catálogo de e-commerce.',
    tecnologias: ['React.js', 'Node.js', 'MongoDB'],
    imagem: 'projetos/petshop.jpg',
    links: [gh('petshop_api', 'API'), gh('petshop_web', 'Web'), video('Q9N18BhBG3E')],
  },
  {
    semestre: '4º Semestre',
    titulo: 'Life + (Web)',
    descricao: 'Plataforma web para gestão da saúde, centralizando receitas, exames e lembretes de medicamentos.',
    tecnologias: ['React.js', 'Node.js', 'PostgreSQL'],
    imagem: 'projetos/lifeplus-web.png',
    links: [gh('life-plus-api', 'API'), gh('life-plus-web', 'Web')],
  },
  {
    semestre: '5º Semestre',
    titulo: 'Life + (Mobile)',
    descricao: 'Aplicativo mobile para controle de rotina de medicamentos, notificações e organização de exames.',
    tecnologias: ['React Native', 'Node.js', 'PostgreSQL'],
    imagem: 'projetos/lifeplus-mobile.png',
    links: [gh('life-plus-api', 'API'), gh('life-plus-mobile', 'Mobile')],
  },
  {
    semestre: '6º Semestre',
    titulo: 'Enali',
    descricao: 'Sistema de e-commerce para gerenciar clientes, pedidos, produtos, estoque, materiais e fornecedores. Fiquei responsável pelas entidades Material e Fornecedor.',
    tecnologias: ['Kotlin', 'Spring Boot', 'PostgreSQL', 'Compose Multiplatform'],
    links: [gh('enali-backend', 'Backend', 'RenanFaAl'), gh('enali-Front', 'Frontend', 'RenanFaAl')],
  },
]

export const stack = ['Java', 'JavaScript', 'TypeScript', 'Node.js', 'React', 'MySQL', 'MongoDB', 'HTML', 'CSS', 'Bootstrap', 'Handlebars', 'Git']

export const redes = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafael-brito-2336222b5/', icon: 'ri-linkedin-box-line' },
  { label: 'GitHub', url: 'https://github.com/Rafaelnascimento64', icon: 'ri-github-line' },
  { label: 'Instagram', url: 'https://www.instagram.com/rafael____brito/', icon: 'ri-instagram-line' },
  { label: 'WhatsApp', url: 'https://wa.me/5511940297412', icon: 'ri-whatsapp-line' },
]
