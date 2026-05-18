import {
  BookOpen,
  GraduationCap,
  MonitorPlay,
  Users,
} from 'lucide-react'

const services = [
  {
    id: 1,
    title: 'Cursos Online',
    description: 'Aprenda com cursos modernos e atualizados.',
    icon: BookOpen,
    link: '/cursos-online'
  },
  {
    id: 2,
    title: 'Certificados',
    description: 'Receba certificados reconhecidos ao concluir cursos.',
    icon: GraduationCap,
    link: '/certificados'
  },
  {
    id: 3,
    title: 'Aulas ao Vivo',
    description: 'Participe de aulas interativas em tempo real.',
    icon: MonitorPlay,
    link: '/aulas-ao-vivo'
  },
  {
    id: 4,
    title: 'Comunidade',
    description: 'Interaja com alunos e professores da plataforma.',
    icon: Users,
    link: '/comunidade'
  },
]

export default services