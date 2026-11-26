export interface EducationItem {
  course: string;
  institution: string;
  status?: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  location: string;
  githubHandle: string;
  githubUrl: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  education: EducationItem[];
}

export const PROFILE: ProfileData = {
  name: 'Matheus Daniel Oliveira Borges',
  shortName: 'Matheus Borges',
  role: 'Desenvolvedor Full Stack & Analista de Sistemas',
  headline:
    'Projeto, integro e sustento sistemas corporativos, rotinas de dados em ambiente crítico, automações e fluxos com IA auto-hospedada.',
  location: 'São José do Rio Preto, SP',
  githubHandle: 'github.com/md-oliveira',
  githubUrl: 'https://github.com/md-oliveira',
  email: 'mo165082@gmail.com',
  phoneDisplay: '(17) 99708-5200',
  phoneHref: 'tel:+5517997085200',
  education: [
    {
      course: 'Informática para Negócios',
      institution: 'FATEC São José do Rio Preto',
      status: 'em andamento',
    },
    {
      course: 'Técnico em Informática',
      institution: 'SENAC São José do Rio Preto',
    },
  ],
};
