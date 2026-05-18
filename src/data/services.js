import {
  BookOpen,
  GraduationCap,
  MonitorPlay,
  Users,
} from 'lucide-react'


const services = [
  // Lista de serviços oferecidos pela plataforma
  // Serviço de cursos online que oferece uma variedade de cursos para os alunos
  {
    id: 1,
    title: 'Cursos Online',
    description: 'Aprenda com cursos modernos e atualizados.',
    icon: BookOpen,
    link: '/cursos-online'
  },
  // Serviço de certificados que oferece reconhecimento para os alunos que completam os cursos
  {
    id: 2,
    title: 'Certificados',
    description: 'Receba certificados reconhecidos ao concluir cursos.',
    icon: GraduationCap,
    link: '/certificados'
  },
  // Serviço de aulas ao vivo que oferece interação em tempo real com professores
  {
    id: 3,
    title: 'Aulas ao Vivo',
    description: 'Participe de aulas interativas em tempo real.',
    icon: MonitorPlay,
    link: '/aulas-ao-vivo'
  },
  // Serviço de comunidade que oferece um espaço para interação entre alunos e professores
  {
    id: 4,
    title: 'Comunidade',
    description: 'Interaja com alunos e professores da plataforma.',
    icon: Users,
    link: '/comunidade'
  },
]

export default services