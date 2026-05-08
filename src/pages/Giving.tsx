import { useState } from 'react';
import { Heart, CreditCard, Building2, Smartphone, ChevronRight, Check, Globe, Copy, CheckCircle, X, ArrowRight, Banknote, Gift } from 'lucide-react';

const givingOptions = [
  { id: 'tithe', label: 'Tithe', icon: Heart, description: 'Honor the Lord with your firstfruits' },
  { id: 'offering', label: 'Offering', icon: Gift, description: 'Give cheerfully unto the Lord' },
  { id: 'building', label: 'Building Fund', icon: Building2, description: 'Support church infrastructure' },
  { id: 'missions', label: 'Missions', icon: Globe, description: 'Support global evangelism' },
];

const amounts = [
  { value: 5000, label: '5,000' },
  { value: 10000, label: '10,000' },
  { value: 20000, label: '20,000' },
  { value: 50000, label: '50,000' },
  { value: 100000, label: '100,000' },
];

const bankAccounts = [
  {
    name: 'Winners Chapel International DSM',
    bank: 'CRDB Bank',
    account: '0150277768700',
    currency: 'TZS',
    branch: 'Ubungo Branch'
  },
  {
    name: 'Winners Chapel International DSM',
    bank: 'NMB Bank',
    account: '4011001789',
    currency: 'TZS',
    branch: 'Main Branch'
  },
  {
    name: 'Winners Chapel International DSM',
    bank: 'Bank of Tanzania',
    account: '0011037719',
    currency: 'USD',
    branch: 'International'
  }
];

const mobileMoneyOptions = [
  { name: 'M-Pesa', code: '*150*00#', color: 'bg-green-600' },
  { name: 'Tigo Pesa', code: '*150*01#', color: 'bg-blue-600' },
  { name: 'Airtel Money', code: '*150*60#', color: 'bg-red-600' },
];

interface GivingRecord {
  type: string;
  amount: string;
  date: string;
  status: 'completed' | 'pending';
}

const recentGivings: GivingRecord[] = [
  { type: 'Tithe', amount: 'TZS 50,000', date: '02 May 2026', status: 'completed' },
  { type: 'Offering', amount: 'TZS 10,000', date: '28 Apr 2026', status: 'completed' },
  { type: 'Building Fund', amount: 'TZS 25,000', date: '20 Apr 2026', status: 'completed' },
  { type: 'Missions', amount: 'TZS 15,000', date: '14 Apr 2026', status: 'completed' }
];

export default function Giving() {
  const [selectedType, setSelectedType] = useState('tithe');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50000);
  const [customAmount, setCustomAmount] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'mobile' | 'bank' | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedAccount(text);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  const getAmount = () => {
    if (customAmount) return parseInt(customAmount.replace(/,/g, ''), 10);
    return selectedAmount || 0;
  };

  const handleProceed = () => {
    if (getAmount() > 0) {
      setShowPayment(true);
    }
  };

  const handlePaymentComplete = () => {
    setShowPayment(false);
    setPaymentMethod(null);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="pt-14">
      <div className="px-4 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold">Giving</h1>
        <p className="text-sm text-gray-400 mt-1">Partner with us in Kingdom advancement</p>
      </div>

      {/* Scripture Quote */}
      <div className="px-4 py-4">
        <div className="bg-gradient-to-r from-amber-900/50 to-amber-700/50 rounded-xl p-4 border border-amber-700/30">
          <p className="text-amber-200 italic text-sm leading-relaxed">
            &ldquo;Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over...&rdquo;
          </p>
          <p className="text-amber-400 text-xs mt-2 font-medium">- Luke 6:38</p>
        </div>
      </div>

      {/* Giving Type Selection */}
      <section className="px-4 py-2">
        <h2 className="font-bold mb-3">What would you like to give?</h2>
        <div className="grid grid-cols-2 gap-3">
          {givingOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedType === option.id;
            return (
              <button
                key={option.id}
                onClick={() => setSelectedType(option.id)}
                className={`p-4 rounded-xl text-left transition-all ${
                  isSelected
                    ? 'bg-blue-600 ring-2 ring-blue-400'
                    : 'bg-gray-900 hover:bg-gray-800'
                }`}
              >
                <Icon size={24} className={isSelected ? 'text-white' : 'text-gray-400'} />
                <p className="font-semibold mt-2">{option.label}</p>
                <p className={`text-xs mt-1 ${isSelected ? 'text-blue-200' : 'text-gray-500'}`}>
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Amount Selection */}
      <section className="px-4 py-4">
        <h2 className="font-bold mb-3">Select Amount (TZS)</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {amounts.map((amt) => (
            <button
              key={amt.value}
              onClick={() => {
                setSelectedAmount(amt.value);
                setCustomAmount('');
              }}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedAmount === amt.value && !customAmount
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {amt.label}
            </button>
          ))}
        </div>
        
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">TZS</span>
          <input
            type="text"
            value={customAmount}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, '');
              setCustomAmount(value);
              if (value) setSelectedAmount(null);
            }}
            placeholder="Enter custom amount"
            className="w-full bg-gray-900 rounded-xl pl-14 pr-4 py-4 text-lg font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </section>

      {/* Proceed Button */}
      <section className="px-4 py-4">
        <button
          onClick={handleProceed}
          disabled={!getAmount()}
          className="w-full bg-blue-600 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          <span>Give TZS {getAmount().toLocaleString()}</span>
          <ArrowRight size={20} />
        </button>
      </section>

      {/* Bank Account Details */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold">Bank Account Details</h2>
          <Building2 size={18} className="text-gray-400" />
        </div>
        <div className="space-y-3">
          {bankAccounts.map((account, index) => (
            <div key={index} className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold">{account.bank}</p>
                  <p className="text-sm text-gray-400">{account.name}</p>
                  <p className="text-xs text-gray-500">{account.branch}</p>
                </div>
                <span className="bg-gray-800 px-2 py-1 rounded text-xs font-medium">{account.currency}</span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-800">
                <p className="text-xl font-mono font-bold">{account.account}</p>
                <button
                  onClick={() => handleCopy(account.account)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    copiedAccount === account.account ? 'text-green-500' : 'text-blue-500 hover:text-blue-400'
                  }`}
                >
                  {copiedAccount === account.account ? (
                    <>
                      <CheckCircle size={16} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Giving */}
      <section className="px-4 py-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold">Giving History</h2>
          <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
            See All <ChevronRight size={16} />
          </button>
        </div>
        <div className="bg-gray-900 rounded-xl overflow-hidden">
          {recentGivings.map((giving, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 ${
                index !== recentGivings.length - 1 ? 'border-b border-gray-800' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Check size={18} className="text-green-500" />
                </div>
                <div>
                  <p className="font-medium">{giving.type}</p>
                  <p className="text-sm text-gray-400">{giving.date}</p>
                </div>
              </div>
              <span className="font-bold text-green-500">{giving.amount}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Method Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-end">
          <div className="bg-gray-900 w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gray-900 p-4 border-b border-gray-800 flex items-center justify-between">
              <h2 className="font-bold text-lg">Select Payment Method</h2>
              <button
                onClick={() => {
                  setShowPayment(false);
                  setPaymentMethod(null);
                }}
                className="p-2 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-4">
              {/* Amount Summary */}
              <div className="bg-blue-600/20 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-300">You are giving</p>
                <p className="text-3xl font-bold mt-1">TZS {getAmount().toLocaleString()}</p>
                <p className="text-sm text-blue-300 mt-1 capitalize">{selectedType}</p>
              </div>

              {/* Payment Options */}
              {!paymentMethod ? (
                <div className="space-y-3">
                  <button
                    onClick={() => setPaymentMethod('mobile')}
                    className="w-full bg-green-600 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-green-700 transition-colors"
                  >
                    <Smartphone size={24} />
                    Mobile Money
                  </button>
                  <button
                    onClick={() => setPaymentMethod('bank')}
                    className="w-full bg-gray-800 py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-700 transition-colors"
                  >
                    <Building2 size={24} />
                    Bank Transfer
                  </button>
                </div>
              ) : paymentMethod === 'mobile' ? (
                <div>
                  <h3 className="font-bold mb-4">Select Mobile Money Provider</h3>
                  <div className="space-y-3">
                    {mobileMoneyOptions.map((option, index) => (
                      <button
                        key={index}
                        onClick={handlePaymentComplete}
                        className={`w-full ${option.color} py-4 rounded-xl font-bold flex items-center justify-between px-6 hover:opacity-90 transition-opacity`}
                      >
                        <span>{option.name}</span>
                        <span className="text-sm opacity-80">Dial {option.code}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setPaymentMethod(null)}
                    className="w-full mt-4 text-gray-400 py-2"
                  >
                    Back to payment options
                  </button>
                </div>
              ) : (
                <div>
                  <h3 className="font-bold mb-4">Bank Transfer Details</h3>
                  <div className="space-y-3 mb-4">
                    {bankAccounts.slice(0, 2).map((account, index) => (
                      <div key={index} className="bg-gray-800 rounded-xl p-4">
                        <p className="font-semibold">{account.bank}</p>
                        <p className="text-sm text-gray-400">{account.name}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="font-mono font-bold">{account.account}</p>
                          <button
                            onClick={() => handleCopy(account.account)}
                            className="text-blue-500 text-sm"
                          >
                            {copiedAccount === account.account ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handlePaymentComplete}
                    className="w-full bg-blue-600 py-4 rounded-xl font-bold"
                  >
                    I&apos;ve Made the Transfer
                  </button>
                  <button
                    onClick={() => setPaymentMethod(null)}
                    className="w-full mt-4 text-gray-400 py-2"
                  >
                    Back to payment options
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 left-4 right-4 z-50">
          <div className="bg-green-600 rounded-xl p-4 flex items-center gap-3 shadow-lg">
            <CheckCircle size={24} />
            <div>
              <p className="font-bold">Thank you for giving!</p>
              <p className="text-sm text-green-200">May God bless you abundantly</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
