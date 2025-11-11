import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Gamepad2, Zap, ShieldCheck, Lock, Headphones, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { popularGames, promos, trustBadges, paymentMethods } from '../mock';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = popularGames.filter(game =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    game.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGameClick = (gameId) => {
    navigate(`/game/${gameId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-8 h-8 text-[#0066FF]" />
            <span className="text-2xl font-bold text-white">GameTop</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#games" className="text-slate-300 hover:text-white transition-colors">Games</a>
            <a href="#promo" className="text-slate-300 hover:text-white transition-colors">Promo</a>
            <a href="#help" className="text-slate-300 hover:text-white transition-colors">Bantuan</a>
            <Button size="sm" className="bg-[#0066FF] hover:bg-[#0052CC] text-white">
              Login
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-4 bg-purple-600/20 text-purple-400 border-purple-500/50 hover:bg-purple-600/30">
            <Zap className="w-3 h-3 mr-1" />
            Top-up Instant & Terpercaya
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Top-up Game Favorit<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0066FF] to-purple-500">
              Cepat & Mudah
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            Ribuan game tersedia. Proses otomatis. Harga terbaik.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Cari game favoritmu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-[#0066FF] focus:ring-[#0066FF]"
            />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12">
          {trustBadges.map((badge) => {
            const Icon = badge.icon === 'ShieldCheck' ? ShieldCheck : 
                        badge.icon === 'Lock' ? Lock : 
                        badge.icon === 'Zap' ? Zap : Headphones;
            return (
              <div key={badge.id} className="flex items-center gap-2 justify-center text-slate-400">
                <Icon className="w-5 h-5 text-[#0066FF]" />
                <span className="text-sm">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Games */}
      <section id="games" className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-white">Game Populer</h2>
          <Button variant="ghost" className="text-[#0066FF] hover:text-[#0052CC] hover:bg-slate-800">
            Lihat Semua
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game) => (
            <Card
              key={game.id}
              className="bg-slate-900/50 border-slate-800 hover:border-[#0066FF] transition-all duration-300 cursor-pointer group overflow-hidden"
              onClick={() => handleGameClick(game.id)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60"></div>
                {game.popular && (
                  <Badge className="absolute top-3 right-3 bg-purple-600 border-0 text-white">
                    Popular
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#0066FF] transition-colors">
                  {game.name}
                </h3>
                <p className="text-sm text-slate-400">{game.publisher}</p>
                <Badge variant="outline" className="mt-2 border-slate-700 text-slate-400">
                  {game.category}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">Game tidak ditemukan. Coba kata kunci lain.</p>
          </div>
        )}
      </section>

      {/* Promo Section */}
      <section id="promo" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white mb-8">Promo Spesial</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promos.map((promo) => (
            <Card key={promo.id} className="bg-gradient-to-br from-[#0066FF]/10 to-purple-600/10 border-[#0066FF]/30 hover:border-[#0066FF] transition-all duration-300">
              <CardContent className="p-6">
                <Badge className="mb-3 bg-[#0066FF] border-0 text-white">
                  {promo.code}
                </Badge>
                <h3 className="text-lg font-bold text-white mb-2">{promo.title}</h3>
                <p className="text-sm text-slate-400 mb-4">{promo.description}</p>
                <p className="text-xs text-slate-500">Berlaku hingga {promo.validUntil}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Gamepad2 className="w-6 h-6 text-[#0066FF]" />
                <span className="text-xl font-bold text-white">GameTop</span>
              </div>
              <p className="text-slate-400 text-sm">
                Platform top-up game terpercaya di Indonesia. Cepat, aman, dan terjangkau.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Top-up Game</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Voucher Game</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Card</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Bantuan</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cara Top-up</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Hubungi Kami</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Metode Pembayaran</h4>
              <div className="grid grid-cols-3 gap-2">
                {paymentMethods.slice(0, 6).map((method) => (
                  <div key={method.id} className="bg-slate-900 rounded p-2 text-center">
                    <span className="text-xs text-slate-400">{method.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
            <p>&copy; 2025 GameTop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;