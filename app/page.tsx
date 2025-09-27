"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Minus, Plus, Trophy, Menu, X, Play } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const quantities = [20, 40, 60, 80, 100, 200];
  const multiplier = 0.55;

  const card2CheckoutLinks = {
    20: "https://pay.pague-seguro.shop/checkout/e706e364-1826-4015-ba66-1729e12e4139",
    40: "https://pay.pague-seguro.shop/checkout/fdee7871-2ee9-4eac-95f2-206d393c2821",
    60: "https://pay.pague-seguro.shop/checkout/2f13311a-b390-432f-8757-526403b2bc0c",
    80: "https://pay.pague-seguro.shop/checkout/1bd66acb-f8d7-47e6-83e1-6bb5298ea23c",
    100: "https://pay.pague-seguro.shop/checkout/762072af-7346-4082-8197-b3b3e2f24dd1",
    200: "https://pay.pague-seguro.shop/checkout/f3adcd2f-4ca1-453b-9fa0-99353be19518",
  };

  const card3CheckoutLinks = {
    40: "https://pay.pague-seguro.shop/checkout/ba4f0186-fc6f-4053-8549-2d8c779be7c6",
    60: "https://pay.pague-seguro.shop/checkout/70534ade-c5fd-4ec0-8abe-2bd260ec6a72",
    80: "https://pay.pague-seguro.shop/checkout/820f0266-4b90-49a9-92d3-a1226c5fa3ba",
    100: "https://pay.pague-seguro.shop/checkout/31b8e75c-2d26-4456-a603-c1be9c46ba67",
    140: "https://pay.pague-seguro.shop/checkout/d6dea6a8-20df-4997-bf81-831d7289cd9a",
    200: "https://pay.pague-seguro.shop/checkout/a85be555-453e-48d7-b042-13635d8d4c49",
  };

  const [heroCardQuantity, setHeroCardQuantity] = useState(quantities[0]);
  const [heroCardPrice, setHeroCardPrice] = useState(quantities[0] * multiplier);

  const [card1Quantity, setCard1Quantity] = useState(quantities[0]);
  const [card1Price, setCard1Price] = useState(quantities[0] * multiplier);

  const [card2Quantity, setCard2Quantity] = useState(quantities[0]);
  const [card2Price, setCard2Price] = useState(quantities[0] * multiplier);

  const [card3Quantity, setCard3Quantity] = useState(quantities[0]);
  const [card3Price, setCard3Price] = useState(quantities[0] * multiplier);

  const handleQuantityChange = (currentQuantity, cardType, increment) => {
    const currentIndex = quantities.indexOf(currentQuantity);
    let newIndex = currentIndex;

    if (increment) {
      newIndex = Math.min(currentIndex + 1, quantities.length - 1);
    } else {
      newIndex = Math.max(currentIndex - 1, 0);
    }

    const newQuantity = quantities[newIndex];
    const newPrice = newQuantity * multiplier;

    switch (cardType) {
      case 'hero':
        setHeroCardQuantity(newQuantity);
        setHeroCardPrice(newPrice);
        break;
      case 'card1':
        setCard1Quantity(newQuantity);
        setCard1Price(newPrice);
        break;
      case 'card2':
        setCard2Quantity(newQuantity);
        setCard2Price(newPrice);
        break;
      case 'card3':
        setCard3Quantity(newQuantity);
        setCard3Price(newPrice);
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/images/vivasorte-logo-new.png" alt="Viva Sorte +" className="h-10 md:h-12 w-auto" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#sorteios" className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:scale-105">
                Sorteios
              </a>
              <a href="#resultados" className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:scale-105">
                Resultados
              </a>
              <a href="#como-funciona" className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:scale-105">
                Como Funciona
              </a>
              <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:scale-105">
                Contato
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-border/40 pt-4 animate-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col space-y-4">
                <a 
                  href="#sorteios" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sorteios
                </a>
                <a 
                  href="#resultados" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Resultados
                </a>
                <a 
                  href="#como-funciona" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Como Funciona
                </a>
                <a 
                  href="#contato" 
                  className="text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contato
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Video/Banner Section */}
      <section className="py-8 bg-gradient-to-r from-primary/10 to-purple-500/10 animate-in fade-in duration-1000">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="relative w-full max-w-4xl">
              {!videoError ? (
                <video 
                  className="w-full h-auto rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl" 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  onError={() => setVideoError(true)}
                >
                  <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/VID-20250927-WA0013-uYWMkZWCs4vlhNajeQsNwrhrosOIek.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeos.
                </video>
              ) : (
                <div className="relative w-full h-64 md:h-96 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="relative text-center text-white z-10 px-4">
                    <h2 className="text-2xl md:text-4xl font-bold mb-4">VivaSort+</h2>
                    <p className="text-lg md:text-xl mb-6">A cada ponto, uma nova chance de ganhar!</p>
                    <Button className="bg-white text-blue-600 hover:bg-gray-100 transition-all duration-200 hover:scale-105">
                      <Play className="w-4 h-4 mr-2" />
                      Assistir Vídeo
                    </Button>
                  </div>
                  <div className="absolute inset-0 grid-pattern opacity-20"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 md:space-y-8 animate-in slide-in-from-left duration-1000">
              <div className="space-y-4 md:space-y-6">
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold leading-tight text-balance">
                  Transforme sua sorte em <span className="gradient-text animate-pulse-glow">prêmios</span> incríveis
                </h1>

              </div>
            </div>

            <div className="animate-in slide-in-from-right duration-1000 delay-300">
              <Card className="overflow-hidden border-0 shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl">
                <div className="relative">
                  {!videoError ? (
                    <video 
                      className="w-full h-48 md:h-64 object-cover" 
                      autoPlay 
                      muted 
                      loop 
                      playsInline
                      onError={() => setVideoError(true)}
                    >
                      <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/VID-20250926-WA0520-8D16vPacb7zlrYFBl5HtFJ71bf3KVP.mp4" type="video/mp4" />
                      Seu navegador não suporta vídeos.
                    </video>
                  ) : (
                    <div className="w-full h-48 md:h-64 bg-gradient-to-r from-yellow-400 to-blue-600 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="relative text-center text-white z-10">
                        <h3 className="text-xl md:text-2xl font-bold mb-2">Carros Sonhados</h3>
                        <p className="text-sm md:text-base">Concorra a carros incríveis!</p>
                      </div>
                      <div className="absolute inset-0 grid-pattern opacity-20"></div>
                    </div>
                  )}
                </div>

                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent hover:bg-accent transition-colors" onClick={() => handleQuantityChange(heroCardQuantity, 'hero', false)}>
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="font-bold text-lg px-4">{heroCardQuantity}</span>
                      <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent hover:bg-accent transition-colors" onClick={() => handleQuantityChange(heroCardQuantity, 'hero', true)}>
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Termina em</div>
                      <div className="font-bold text-red-500 animate-pulse">1 dia</div>
                    </div>
                  </div>

                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold transition-all duration-200 hover:scale-105 hover:shadow-lg" onClick={() => window.location.href = `https://checkout.example.com/hero?quantity=${heroCardQuantity}&price=${heroCardPrice.toFixed(2)}`}>
                    Participar Agora - R$ {heroCardPrice.toFixed(2).replace(".", ",")}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>



      {/* Active Raffles Section */}
      <section id="sorteios" className="py-20 bg-gradient-to-br from-primary/5 via-purple-500/5 to-blue-500/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">Sorteios Ativos</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Participe agora dos sorteios mais emocionantes e concorra a prêmios incríveis
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="relative">
                <img src="/images/card-purple-500mil.png" alt="Sorteio 500 MIL" className="w-full h-64 object-cover" />
              </div>

              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent" onClick={() => handleQuantityChange(card1Quantity, 'card1', false)}>
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="font-bold text-lg px-4">{card1Quantity}</span>
                    <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent" onClick={() => handleQuantityChange(card1Quantity, 'card1', true)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Termina em</div>
                    <div className="font-bold text-red-500">2 dias</div>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold" onClick={() => window.location.href = card2CheckoutLinks[card1Quantity]}>
                  Comprar - R$ {card1Price.toFixed(2).replace(".", ",")}
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="relative">
                <img src="/images/card-blue-3mil.png" alt="Sorteio 3 MIL" className="w-full h-64 object-cover" />
              </div>

              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent" onClick={() => handleQuantityChange(card2Quantity, 'card2', false)}>
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="font-bold text-lg px-4">{card2Quantity}</span>
                    <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent" onClick={() => handleQuantityChange(card2Quantity, 'card2', true)}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Termina em</div>
                    <div className="font-bold text-red-500">15 horas</div>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold" onClick={() => window.location.href = card3CheckoutLinks[card2Quantity]}>
                  Comprar - R$ {card2Price.toFixed(2).replace(".", ",")}
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="relative">
                <img src="/images/card-yellow-10mil.png" alt="Sorteio 10 MIL" className="w-full h-64 object-cover" />
              </div>

              <CardContent className="p-4">
                  <div className="flex items-center justify-center mb-4">
                    <Button className="w-full bg-red-600 text-white font-bold cursor-not-allowed" disabled>
                      Esgotado
                    </Button>
                  </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Ver Todos os Sorteios
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Winners Section */}
      <section id="resultados" className="py-12 md:py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12 md:mb-16 animate-in fade-in duration-1000">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Trophy className="w-6 md:w-8 h-6 md:h-8 text-primary animate-bounce" />
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">Ganhadores do último sorteio</h2>
            </div>
            <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
              Confira os ganhadores do sorteio da edição 003 de domingo, 21 de setembro de 2025
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <Card className="text-center p-4 md:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-in slide-in-from-bottom duration-1000">
              <div className="space-y-4">
                <div className="w-16 md:w-20 h-16 md:h-20 mx-auto bg-blue-100 rounded-lg flex items-center justify-center animate-float">
                  <div className="w-12 md:w-16 h-12 md:h-16 bg-blue-400 rounded-lg flex items-center justify-center">
                    <div className="w-8 md:w-12 h-8 md:h-12 bg-blue-500 rounded-full"></div>
                  </div>
                </div>

                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold inline-flex items-center hover:bg-blue-200 transition-colors">
                  🍀 17090571
                </div>

                <div className="flex flex-row items-center justify-center space-x-2">
                  <h3 className="font-bold text-lg">Eliseto P. S.</h3>
                  <p className="text-muted-foreground text-sm">Feira de Santana - BA</p>
                </div>

                <div className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-colors">
                  <p className="font-bold text-green-700 text-lg md:text-xl">R$ 1.000.000,00</p>
                  <p className="text-green-600 text-sm">Valor líquido</p>
                </div>
              </div>
            </Card>

            <Card className="text-center p-4 md:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-in slide-in-from-bottom duration-1000 delay-200">
              <div className="space-y-4">
                <div className="w-16 md:w-20 h-16 md:h-20 mx-auto bg-blue-100 rounded-lg flex items-center justify-center animate-float" style={{animationDelay: '0.5s'}}>
                  <div className="w-12 md:w-16 h-12 md:h-16 bg-blue-400 rounded-lg flex items-center justify-center">
                    <div className="w-8 md:w-12 h-8 md:h-12 bg-blue-500 rounded-full"></div>
                  </div>
                </div>

                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold inline-flex items-center hover:bg-blue-200 transition-colors">
                  🍀 10569968
                </div>

                <div className="flex flex-row items-center justify-center space-x-2">
                  <h3 className="font-bold text-lg">Aloísio V. P.</h3>
                  <p className="text-muted-foreground text-sm">Itapecerica da Serra - SP</p>
                </div>

                <div className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-colors">
                  <p className="font-bold text-green-700 text-lg md:text-xl">R$ 50.000,00</p>
                  <p className="text-green-600 text-sm">Valor líquido - #SP</p>
                </div>
              </div>
            </Card>

            <Card className="text-center p-4 md:p-6 bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-in slide-in-from-bottom duration-1000 delay-400 md:col-span-2 lg:col-span-1">
              <div className="space-y-4">
                <div className="w-16 md:w-20 h-16 md:h-20 mx-auto bg-blue-100 rounded-lg flex items-center justify-center animate-float" style={{animationDelay: '1s'}}>
                  <div className="w-12 md:w-16 h-12 md:h-16 bg-blue-400 rounded-lg flex items-center justify-center">
                    <div className="w-8 md:w-12 h-8 md:h-12 bg-blue-500 rounded-full"></div>
                  </div>
                </div>

                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold inline-flex items-center hover:bg-blue-200 transition-colors">
                  🍀 1141726
                </div>

                <div className="flex flex-row items-center justify-center space-x-2">
                  <h3 className="font-bold text-lg">Irmão E.</h3>
                  <p className="text-muted-foreground text-sm">Uberlândia - MG</p>
                </div>

                <div className="bg-green-50 p-3 rounded-lg hover:bg-green-100 transition-colors">
                  <p className="font-bold text-green-700 text-lg md:text-xl">R$ 50.000,00</p>
                  <p className="text-green-600 text-sm">Valor - #MG</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-8 md:mt-12 animate-in fade-in duration-1000 delay-600">
            <Button className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 py-3 text-base md:text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg">
              Ver mais resultados
              <ArrowRight className="w-4 md:w-5 h-4 md:w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">Pronto para mudar sua sorte?</h2>
            <p className="text-xl text-muted-foreground">
              Junte-se a milhares de pessoas que já transformaram suas vidas com o VivaSort. Cadastre-se agora e
              participe do próximo sorteio!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Começar Agora - É Grátis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                Ver Sorteios Ativos
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-4 pt-8">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-muted-foreground">Cadastro gratuito</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-muted-foreground">Sem taxas ocultas</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-muted-foreground">Suporte 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border/40 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img src="/images/vivasorte-logo-new.png" alt="Viva Sorte +" className="h-10 w-auto" />
              </div>
              <p className="text-muted-foreground">
                A plataforma de sorteios mais confiável do Brasil. Transformando sonhos em realidade.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Sorteios</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Ativos
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Finalizados
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Resultados
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Ganhadores
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Suporte</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Central de Ajuda
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Como Funciona
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contato
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Legal</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Termos de Uso
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacidade
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Regulamento
                  </a>
                </div>
                <div>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Certificações
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 VivaSort. Todos os direitos reservados. Jogue com responsabilidade.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
