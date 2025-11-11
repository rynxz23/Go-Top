import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Gamepad2, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { popularGames, denominations, paymentMethods, formatCurrency } from '../mock';
import TransactionModal from '../components/TransactionModal';
import { useToast } from '../hooks/use-toast';

const GameDetail = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const game = popularGames.find(g => g.id === gameId);

  const [step, setStep] = useState(1);
  const [playerId, setPlayerId] = useState('');
  const [playerIdError, setPlayerIdError] = useState('');
  const [selectedDenom, setSelectedDenom] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  if (!game) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 text-lg mb-4">Game tidak ditemukan</p>
          <Button onClick={() => navigate('/')} className="bg-[#0066FF] hover:bg-[#0052CC]">
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    );
  }

  const gameDenoms = denominations[gameId] || [];

  const validatePlayerId = () => {
    setIsValidating(true);
    setTimeout(() => {
      setIsValidating(false);
      if (playerId.length < 5) {
        setPlayerIdError('Player ID harus minimal 5 karakter');
        toast({
          variant: "destructive",
          title: "Player ID tidak valid",
          description: "Silakan masukkan Player ID yang benar"
        });
      } else {
        setPlayerIdError('');
        setStep(2);
        toast({
          title: "Player ID berhasil divalidasi",
          description: `ID: ${playerId}`
        });
      }
    }, 1000);
  };

  const handleDenomSelect = (denom) => {
    setSelectedDenom(denom);
    setStep(3);
  };

  const handlePaymentSelect = (payment) => {
    setSelectedPayment(payment);
  };

  const handlePurchase = () => {
    if (!playerId || !selectedDenom || !selectedPayment) {
      toast({
        variant: "destructive",
        title: "Data tidak lengkap",
        description: "Pastikan semua data terisi dengan benar"
      });
      return;
    }
    setIsModalOpen(true);
  };

  const getTotalPrice = () => {
    if (!selectedDenom || !selectedPayment) return 0;
    return selectedDenom.price + selectedPayment.fee;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="text-slate-300 hover:text-white hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-6 h-6 text-[#0066FF]" />
              <span className="text-xl font-bold text-white">GameTop</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Game Header */}
        <div className="flex items-center gap-6 mb-8 bg-slate-900/50 rounded-lg p-6 border border-slate-800">
          <img
            src={game.image}
            alt={game.name}
            className="w-24 h-24 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">{game.name}</h1>
            <p className="text-slate-400">{game.publisher}</p>
            <Badge className="mt-2 bg-purple-600 border-0">{game.category}</Badge>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 gap-4">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= s
                      ? 'bg-[#0066FF] text-white'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                <span
                  className={`text-sm font-medium ${
                    step >= s ? 'text-white' : 'text-slate-500'
                  }`}
                >
                  {s === 1 ? 'Player ID' : s === 2 ? 'Nominal' : 'Pembayaran'}
                </span>
              </div>
              {s < 3 && (
                <div
                  className={`w-12 h-1 rounded ${
                    step > s ? 'bg-[#0066FF]' : 'bg-slate-800'
                  }`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Player ID */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0066FF] text-white text-sm font-bold">
                    1
                  </span>
                  Masukkan Player ID
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="playerId" className="text-slate-300">
                    Player ID / User ID
                  </Label>
                  <Input
                    id="playerId"
                    type="text"
                    value={playerId}
                    onChange={(e) => {
                      setPlayerId(e.target.value);
                      setPlayerIdError('');
                    }}
                    placeholder="Contoh: 123456789"
                    className="mt-2 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    disabled={step > 1}
                  />
                  {playerIdError && (
                    <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {playerIdError}
                    </div>
                  )}
                  <p className="text-sm text-slate-500 mt-2">
                    Masukkan Player ID yang valid untuk melanjutkan
                  </p>
                </div>
                {step === 1 && (
                  <Button
                    onClick={validatePlayerId}
                    disabled={!playerId || isValidating}
                    className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white"
                  >
                    {isValidating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Memvalidasi...
                      </>
                    ) : (
                      'Lanjutkan'
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Step 2: Select Denomination */}
            {step >= 2 && (
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0066FF] text-white text-sm font-bold">
                      2
                    </span>
                    Pilih Nominal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gameDenoms.map((denom) => (
                      <div
                        key={denom.id}
                        onClick={() => handleDenomSelect(denom)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                          selectedDenom?.id === denom.id
                            ? 'border-[#0066FF] bg-[#0066FF]/10'
                            : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-bold text-lg">
                              {denom.amount} {gameId === 'ml' || gameId === 'ff' ? 'Diamond' : 'Credits'}
                            </p>
                            {denom.bonus > 0 && (
                              <Badge className="mt-1 bg-purple-600 text-xs border-0">
                                +{denom.bonus} Bonus
                              </Badge>
                            )}
                          </div>
                          <p className="text-[#0066FF] font-semibold">
                            {formatCurrency(denom.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Select Payment */}
            {step >= 3 && (
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0066FF] text-white text-sm font-bold">
                      3
                    </span>
                    Pilih Metode Pembayaran
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.id}
                        onClick={() => handlePaymentSelect(method)}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-[1.02] ${
                          selectedPayment?.id === method.id
                            ? 'border-[#0066FF] bg-[#0066FF]/10'
                            : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center">
                              <span className="text-2xl">{method.name[0]}</span>
                            </div>
                            <div>
                              <p className="text-white font-semibold">{method.name}</p>
                              <p className="text-sm text-slate-400 capitalize">{method.type}</p>
                            </div>
                          </div>
                          {method.fee > 0 && (
                            <p className="text-slate-400 text-sm">
                              +{formatCurrency(method.fee)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900/50 border-slate-800 sticky top-24">
              <CardHeader>
                <CardTitle className="text-white">Ringkasan Pesanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Game:</span>
                    <span className="text-white font-medium">{game.name}</span>
                  </div>
                  {playerId && (
                    <div className="flex justify-between text-slate-400">
                      <span>Player ID:</span>
                      <span className="text-white font-medium">{playerId}</span>
                    </div>
                  )}
                  {selectedDenom && (
                    <>
                      <div className="flex justify-between text-slate-400">
                        <span>Nominal:</span>
                        <span className="text-white font-medium">
                          {selectedDenom.amount} {gameId === 'ml' || gameId === 'ff' ? 'Diamond' : 'Credits'}
                        </span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Harga:</span>
                        <span className="text-white font-medium">{formatCurrency(selectedDenom.price)}</span>
                      </div>
                    </>
                  )}
                  {selectedPayment && (
                    <>
                      <div className="flex justify-between text-slate-400">
                        <span>Pembayaran:</span>
                        <span className="text-white font-medium">{selectedPayment.name}</span>
                      </div>
                      {selectedPayment.fee > 0 && (
                        <div className="flex justify-between text-slate-400">
                          <span>Biaya Admin:</span>
                          <span className="text-white font-medium">{formatCurrency(selectedPayment.fee)}</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <div className="border-t border-slate-700 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-[#0066FF]">
                      {formatCurrency(getTotalPrice())}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={handlePurchase}
                  disabled={!playerId || !selectedDenom || !selectedPayment}
                  className="w-full bg-[#0066FF] hover:bg-[#0052CC] text-white text-lg py-6"
                >
                  Bayar Sekarang
                </Button>
                <p className="text-xs text-slate-500 text-center">
                  Dengan melanjutkan, Anda menyetujui syarat dan ketentuan kami
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transactionData={{
          game: game.name,
          playerId,
          denom: selectedDenom,
          payment: selectedPayment,
          total: getTotalPrice()
        }}
      />
    </div>
  );
};

export default GameDetail;