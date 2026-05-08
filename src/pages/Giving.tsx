import { Heart, CreditCard, Building2, Smartphone, ChevronRight, Check, Globe } from 'lucide-react';

const givingOptions = [
  { id: 'tithe', label: 'Tithe', icon: Heart },
  { id: 'offering', label: 'Offering', icon: Heart },
  { id: 'building', label: 'Building Fund', icon: Building2 },
  { id: 'missions', label: 'Missions', icon: Globe },
];

const bankAccounts = [
  {
    name: 'Winners Chapel International DSM',
    bank: 'CRDB Bank',
    account: '0150277768700',
    currency: 'TZS'
  },
  {
    name: 'Winners Chapel International DSM',
    bank: 'NMB Bank',
    account: '4011001789',
    currency: 'TZS'
  },
  {
    name: 'Winners Chapel International DSM',
    bank: 'Bank of Tanzania',
    account: '0011037719',
    currency: 'USD'
  }
];

const recentGivings = [
  { type: 'Tithe', amount: 'TZS 50,000', date: '02 May 2026' },
  { type: 'Offering', amount: 'TZS 10,000', date: '28 Apr 2026' },
  { type: 'Building Fund', amount: 'TZS 25,000', date: '20 Apr 2026' }
];

export default function Giving() {
  return (
    <div className="pt-14">
      <div className="px-4 py-3 border-b border-gray-800">
        <h1 className="text-xl font-bold">Giving</h1>
      </div>

      <section className="px-4 py-4">
        <div className="bg-gradient-to-br from-primary to-green-800 rounded-xl p-6">
          <h2 className="text-lg font-bold mb-2">Give Online</h2>
          <p className="text-sm text-gray-300 mb-6">Partner with us in spreading the Gospel</p>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {givingOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  className="bg-white/10 backdrop-blur-sm p-4 rounded-xl flex flex-col items-center gap-2 hover:bg-white/20 transition-colors"
                >
                  <Icon size={24} className="text-white" />
                  <span className="text-sm font-medium text-white">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-300 mb-3">Select Amount</p>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
              {['5,000', '10,000', '20,000', '50,000', '100,000', 'Other'].map((amount, index) => (
                <button
                  key={index}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                    index === 3
                      ? 'bg-amber-500 text-black'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  TZS {amount}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2">
              <Smartphone size={20} />
              Mobile Money (M-Pesa)
            </button>
            <button className="w-full bg-gray-800 text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2">
              <CreditCard size={20} />
              Bank Transfer
            </button>
          </div>
        </div>
      </section>

      <section className="px-4 py-4">
        <h2 className="text-lg font-bold mb-4">Bank Account Details</h2>
        <div className="space-y-3">
          {bankAccounts.map((account, index) => (
            <div key={index} className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold">{account.bank}</p>
                  <p className="text-sm text-gray-400">{account.name}</p>
                </div>
                <span className="bg-gray-800 px-2 py-1 rounded text-xs">{account.currency}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-lg font-mono font-bold">{account.account}</p>
                <button
                  onClick={() => navigator.clipboard.writeText(account.account)}
                  className="text-blue-500 text-sm font-medium"
                >
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Recent Giving</h2>
          <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
            History <ChevronRight size={16} />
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
    </div>
  );
}