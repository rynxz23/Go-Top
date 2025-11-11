import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, XCircle, Copy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { processTransaction, formatCurrency } from '../mock';
import { useToast } from '../hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const TransactionModal = ({ isOpen, onClose, transactionData }) => {
  const [status, setStatus] = useState('confirming'); // confirming, processing, success, failed
  const [transaction, setTransaction] = useState(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && status === 'confirming') {
      // Reset when modal opens
      setTransaction(null);
    }
  }, [isOpen, status]);

  const handleConfirm = async () => {
    setStatus('processing');

    try {
      const result = await processTransaction({
        ...transactionData,
        timestamp: new Date().toISOString()
      });

      setTransaction(result);
      setStatus('success');
      toast({
        title: "Transaksi berhasil!",
        description: `ID: ${result.transactionId}`
      });
    } catch (error) {
      setStatus('failed');
      toast({
        variant: "destructive",
        title: "Transaksi gagal",
        description: "Terjadi kesalahan. Silakan coba lagi."
      });
    }
  };

  const handleClose = () => {
    setStatus('confirming');
    setTransaction(null);
    onClose();
  };

  const handleBackToHome = () => {
    handleClose();
    navigate('/');
  };

  const copyTransactionId = () => {
    if (transaction?.transactionId) {
      navigator.clipboard.writeText(transaction.transactionId);
      toast({
        title: "ID disalin!",
        description: "Transaction ID berhasil disalin ke clipboard"
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
        {status === 'confirming' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl">Konfirmasi Transaksi</DialogTitle>
              <DialogDescription className="text-slate-400">
                Pastikan data transaksi Anda sudah benar
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="bg-slate-800 rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Game:</span>
                  <span className="font-medium">{transactionData.game}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Player ID:</span>
                  <span className="font-medium">{transactionData.playerId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Item:</span>
                  <span className="font-medium">
                    {transactionData.denom?.amount} Diamond
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Metode Pembayaran:</span>
                  <span className="font-medium">{transactionData.payment?.name}</span>
                </div>
                <div className="border-t border-slate-700 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-[#0066FF]">
                      {formatCurrency(transactionData.total)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                <p className="text-sm text-yellow-200">
                  ⚠️ Pastikan Player ID sudah benar. Kami tidak bertanggung jawab atas kesalahan input.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 border-slate-700 hover:bg-slate-800 text-white"
              >
                Batal
              </Button>
              <Button
                onClick={handleConfirm}
                className="flex-1 bg-[#0066FF] hover:bg-[#0052CC] text-white"
              >
                Konfirmasi & Bayar
              </Button>
            </div>
          </>
        )}

        {status === 'processing' && (
          <div className="py-12 text-center">
            <Loader2 className="w-16 h-16 mx-auto mb-4 text-[#0066FF] animate-spin" />
            <h3 className="text-xl font-bold mb-2">Memproses Transaksi</h3>
            <p className="text-slate-400">Mohon tunggu sebentar...</p>
          </div>
        )}

        {status === 'success' && transaction && (
          <>
            <div className="py-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Transaksi Berhasil!</h3>
              <p className="text-slate-400 mb-6">
                Diamond akan segera masuk ke akun Anda
              </p>
              <div className="bg-slate-800 rounded-lg p-4 space-y-3 text-left">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">Transaction ID:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-slate-700 px-2 py-1 rounded">
                      {transaction.transactionId}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={copyTransactionId}
                      className="h-6 w-6 p-0"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Status:</span>
                  <Badge className="bg-green-600 border-0">Berhasil</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Waktu:</span>
                  <span className="font-medium">
                    {new Date(transaction.createdAt).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 border-slate-700 hover:bg-slate-800 text-white"
              >
                Top-up Lagi
              </Button>
              <Button
                onClick={handleBackToHome}
                className="flex-1 bg-[#0066FF] hover:bg-[#0052CC] text-white"
              >
                Kembali ke Beranda
              </Button>
            </div>
          </>
        )}

        {status === 'failed' && (
          <>
            <div className="py-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Transaksi Gagal</h3>
              <p className="text-slate-400 mb-6">
                Terjadi kesalahan saat memproses transaksi Anda
              </p>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="text-sm text-red-200">
                  Silakan coba lagi atau hubungi customer service jika masalah berlanjut.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 border-slate-700 hover:bg-slate-800 text-white"
              >
                Tutup
              </Button>
              <Button
                onClick={() => setStatus('confirming')}
                className="flex-1 bg-[#0066FF] hover:bg-[#0052CC] text-white"
              >
                Coba Lagi
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default TransactionModal;