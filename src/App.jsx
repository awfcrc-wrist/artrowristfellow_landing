import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Award, 
  BookOpen, 
  Microscope, 
  Globe, 
  Star,
  CheckCircle,
  Mail,
  Phone,
  ArrowRight,
  GraduationCap,
  Stethoscope,
  Target,
  Trophy,
  Heart,
  Building
} from 'lucide-react'
import './App.css'

function App() {
  const [selectedTrack, setSelectedTrack] = useState('base')

  const centers = [
    { city: 'Blumenau', state: 'SC', country: 'Brasil', director: 'Dr. Luiz Guilherme Lenzi' },
    { city: 'Divinópolis', state: 'MG', country: 'Brasil', director: 'Dr. Alexandre Carvalho Quirino' },
    { city: 'Ouro Branco', state: 'MG', country: 'Brasil', director: 'Dr. Leonardo Adami' },
    { city: 'Maceió', state: 'AL', country: 'Brasil', director: 'Dr. Raimundo Araujo' },
    { city: 'Quito', state: '', country: 'Equador', director: 'Dr. Marco Yanez' },
    { city: 'Guadalajara', state: '', country: 'México', director: 'Dr. Francisco Garcia Lira e Dra. Fernanda Espinosa' }
  ]

  const benefits = [
    { icon: Award, title: 'Liderança Internacional', description: 'Dr. Gustavo Mantovani - Presidente LAWA, Ex-Presidente IWAS, Membro IWC' },
    { icon: Microscope, title: 'Cadaver Labs Internacionais', description: 'Padrão IWC-IRCAD em São Paulo (Quirontec) e Barretos (IRCAD)' },
    { icon: BookOpen, title: 'Conteúdo Teórico Completo', description: 'Aulas online ao vivo e gravadas, discussões de casos, Journal Clubs' },
    { icon: Stethoscope, title: 'Experiência Prática Intensiva', description: 'Jornadas cirúrgicas mensais, atividades presenciais supervisionadas' },
    { icon: Target, title: 'Pesquisa e Publicação', description: 'Inserção em projetos científicos e produção de artigos inéditos' },
    { icon: Globe, title: 'Networking Internacional', description: 'Rede exclusiva AWF Alumni, Webinars IWC/IWAS, conexões globais' }
  ]

  const programHighlights = [
    { icon: Calendar, label: 'Duração', value: '11 meses' },
    { icon: Clock, label: 'Carga Horária', value: '300+ horas' },
    { icon: Users, label: 'Vagas Limitadas', value: '5 por trilha/centro' },
    { icon: Trophy, label: 'Certificação', value: 'Padrão Internacional' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header/Navigation */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-blue-900">ARTROWRISTFELLOW</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#programa" className="text-blue-700 hover:text-blue-900 transition-colors">Programa</a>
            <a href="#trilhas" className="text-blue-700 hover:text-blue-900 transition-colors">Trilhas</a>
            <a href="#centros" className="text-blue-700 hover:text-blue-900 transition-colors">Centros</a>
            <a href="#contato" className="text-blue-700 hover:text-blue-900 transition-colors">Contato</a>
          </nav>
          <Button className="bg-blue-600 hover:bg-blue-700">
            Inscreva-se Agora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
            4ª Edição - 2026
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-blue-900 mb-6 leading-tight animate-fade-in-up">
            <span className="gradient-text">ARTROWRISTFELLOW</span>
            <span className="block text-4xl md:text-5xl text-blue-600 mt-2 animate-fade-in-up stagger-2">2026</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            O Programa que Revoluciona a Formação em <strong>Artroscopia do Punho</strong> na América Latina
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 btn-primary hover-lift animate-fade-in-up stagger-3">
              <GraduationCap className="mr-2 h-5 w-5" />
              Inscreva-se Agora
            </Button>
            <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 text-lg px-8 py-4 hover-lift animate-fade-in-up stagger-4">
              <BookOpen className="mr-2 h-5 w-5" />
              Saiba Mais
            </Button>
          </div>
          
          {/* Program Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {programHighlights.map((item, index) => (
              <Card key={index} className={`border-blue-200 bg-white/60 backdrop-blur-sm hover-lift animate-fade-in-up stagger-${index + 3}`}>
                <CardContent className="p-4 text-center">
                  <item.icon className="h-8 w-8 text-blue-600 mx-auto mb-2 animate-float" />
                  <p className="text-sm text-blue-600 font-medium">{item.label}</p>
                  <p className="text-lg font-bold text-blue-900">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="programa" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Uma Nova Era na Educação Cirúrgica</h2>
            <p className="text-xl text-blue-700 max-w-3xl mx-auto">
              Bem-vindo à quarta edição do mais respeitado programa de formação em Artroscopia do Punho da América Latina — 
              agora em um formato ainda mais inteligente, descentralizado e internacionalizado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Dr. Gustavo Mantovani Ruggiero</h3>
              <div className="space-y-4 text-blue-700">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Presidente da LAWA (Latin American Wrist Association)</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Ex-Presidente da IWAS (International Wrist Arthroscopy Society)</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Membro do IWC (International Wrist Centers)</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Chefe do São Paulo Hand Center</span>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>Professor Associado na Universidade de Milão</span>
                </div>
              </div>
            </div>
            <Card className="border-blue-200">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold text-blue-900 mb-4">Objetivo do Programa</h4>
                <p className="text-blue-700 mb-4">
                  Formar cirurgiões plenamente capacitados para aplicar as técnicas artroscópicas na prática clínica real, 
                  através de duas trilhas complementares de aprendizado adaptadas a diferentes perfis profissionais.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium">
                    "Mais que um curso — um legado que transforma a prática da cirurgia artroscópica de punho na América Latina e no mundo."
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Por que escolher ARTROWRISTFELLOW 2026?</h2>
            <p className="text-xl text-blue-700">Excelência, inovação e networking internacional em um só programa</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className={`border-blue-200 bg-white card-hover animate-fade-in-up stagger-${index + 1}`}>
                <CardHeader>
                  <benefit.icon className="h-12 w-12 text-blue-600 mb-4 animate-pulse-gentle" />
                  <CardTitle className="text-blue-900">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-blue-700">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section id="trilhas" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Escolha Sua Trilha de Aprendizado</h2>
            <p className="text-xl text-blue-700">Duas opções complementares para diferentes perfis profissionais</p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-blue-100 p-1 rounded-lg">
              <Button 
                variant={selectedTrack === 'base' ? 'default' : 'ghost'}
                onClick={() => setSelectedTrack('base')}
                className={selectedTrack === 'base' ? 'bg-blue-600 text-white' : 'text-blue-700'}
              >
                AWF Base Circuit
              </Button>
              <Button 
                variant={selectedTrack === 'master' ? 'default' : 'ghost'}
                onClick={() => setSelectedTrack('master')}
                className={selectedTrack === 'master' ? 'bg-blue-600 text-white' : 'text-blue-700'}
              >
                AWF Master Circuit
              </Button>
            </div>
          </div>

          {selectedTrack === 'base' && (
            <Card className="border-blue-200 max-w-4xl mx-auto">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-2xl text-blue-900">AWF Base Circuit</CardTitle>
                <CardDescription className="text-lg text-blue-700">
                  Excelência Regional com Mentoria Presencial
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4">Características:</h4>
                    <ul className="space-y-3 text-blue-700">
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Formação presencial fixa em um dos cinco centros regionais credenciados</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Participação mensal nas jornadas cirúrgicas locais</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Presença do Dr. Gustavo Mantovani em 4 dos 11 meses</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Acesso completo ao conteúdo teórico online</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4">Ideal para:</h4>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-blue-800">
                        Cirurgiões que desejam formação sólida e supervisionada, mas com restrições pessoais ou 
                        profissionais a viagens longas e internacionais.
                      </p>
                    </div>
                    <div className="mt-4">
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        Excelente custo-benefício
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {selectedTrack === 'master' && (
            <Card className="border-blue-200 max-w-4xl mx-auto">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                <CardTitle className="text-2xl text-blue-900">AWF Master Circuit</CardTitle>
                <CardDescription className="text-lg text-blue-700">
                  A Jornada Completa com o Mentor do Programa
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4">Características:</h4>
                    <ul className="space-y-3 text-blue-700">
                      <li className="flex items-start space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span>Formação itinerante pelos cinco centros AWF</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span>Participação direta do Dr. Gustavo Mantovani em TODOS os módulos</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span>Inserção prioritária em pesquisas internacionais</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <Star className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span>Apresentação de casos em Webinars internacionais</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-4">Ideal para:</h4>
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                      <p className="text-blue-800">
                        Profissionais que desejam uma experiência formativa intensa, global e diretamente ao lado do mentor, 
                        com maior exposição a atividades acadêmicas e networking internacional.
                      </p>
                    </div>
                    <div className="mt-4">
                      <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                        Experiência Premium
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Centers Section */}
      <section id="centros" className="py-16 px-4 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Centros de Treinamento AWF 2026</h2>
            <p className="text-xl text-blue-700">Rede internacional de excelência em artroscopia do punho</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {centers.map((center, index) => (
              <Card key={index} className={`border-blue-200 bg-white card-hover animate-fade-in-up stagger-${index + 1}`}>
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="h-5 w-5 text-blue-600 animate-pulse-gentle" />
                    <Badge variant="outline" className="border-blue-200 text-blue-700">
                      {center.country}
                    </Badge>
                  </div>
                  <CardTitle className="text-blue-900">
                    {center.city}{center.state && `, ${center.state}`}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start space-x-2">
                    <Building className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                    <p className="text-sm text-blue-700">{center.director}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Detalhes do Programa</h2>
            <p className="text-xl text-blue-700">Conteúdo abrangente e metodologia comprovada</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  Cronograma
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-blue-900">Início</span>
                  <span className="text-blue-700">Fevereiro 2026</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-blue-900">Término</span>
                  <span className="text-blue-700">Dezembro 2026</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-blue-900">Duração</span>
                  <span className="text-blue-700">11 meses</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-blue-900">Carga Horária</span>
                  <span className="text-blue-700">300+ horas</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900 flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Conteúdo Programático
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900">Curso Básico Cadaver Lab</p>
                    <p className="text-sm text-blue-700">2 dias (20h) - QUIRONTEC/IRCAD</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900">Curso Avançado Cadaver Lab</p>
                    <p className="text-sm text-blue-700">2 dias (20h) - QUIRONTEC/IRCAD</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900">Atividades Presenciais</p>
                    <p className="text-sm text-blue-700">2-3 dias/mês (aprox. 225h)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900">Atividades Online</p>
                    <p className="text-sm text-blue-700">1x/semana (aprox. 40h)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-blue-900">Trabalho Científico</p>
                    <p className="text-sm text-blue-700">Obrigatório para publicação</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para Transformar Sua Carreira?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Junte-se à elite da cirurgia artroscópica de punho e faça parte de uma comunidade internacional de líderes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4">
              <ArrowRight className="mr-2 h-5 w-5" />
              Inscreva-se Agora
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
              <Mail className="mr-2 h-5 w-5" />
              Fale Conosco
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">Entre em Contato</h2>
            <p className="text-xl text-blue-700">Estamos aqui para esclarecer suas dúvidas</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="border-blue-200">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">Email</p>
                      <p className="text-blue-700">awf.crc@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">Telefone</p>
                      <p className="text-blue-700">+55 11 98875-2968</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Globe className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-blue-900">Website</p>
                      <p className="text-blue-700">www.artrowristfellow.com</p>
                      <p className="text-sm text-blue-500">(em desenvolvimento)</p>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="text-center">
                  <p className="text-blue-700 mb-4">
                    <strong>Vagas Limitadas:</strong> AWF Master Circuit (5 vagas) | AWF Base Circuit (5 vagas por centro)
                  </p>
                  <p className="text-sm text-blue-600">
                    Processo seletivo inclui entrevista e avaliação de perfil técnico e motivacional.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <Heart className="h-6 w-6" />
            <span className="text-xl font-bold">ARTROWRISTFELLOW 2026</span>
          </div>
          <p className="text-blue-200 mb-4">
            Programa de Formação em Artroscopia do Punho - América Latina
          </p>
          <div className="flex justify-center space-x-6 text-sm text-blue-300">
            <span>LAWA</span>
            <span>•</span>
            <span>IWAS</span>
            <span>•</span>
            <span>IWC</span>
            <span>•</span>
            <span>São Paulo Hand Center</span>
          </div>
          <p className="text-xs text-blue-400 mt-4">
            © 2026 ARTROWRISTFELLOW. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
