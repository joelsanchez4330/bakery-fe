export const TransactionHistoryTable = ({ transactions }: { transactions: any[] }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
    <div className="p-5 border-b border-slate-100 flex justify-between items-center">
      <h3 className="font-bold text-slate-800 text-lg">Recent Transactions</h3>
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
        Last {transactions.length} orders
      </span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">ID</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Payment</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Amount</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 text-sm text-slate-600">
                {tx.date ? new Date(tx.date).toLocaleDateString() : 'N/A'}
            </td>
              <td className="px-6 py-4 text-sm font-mono text-slate-500">
                #TX-{tx.id.toString().padStart(4, '0')}
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold uppercase">
                  {tx.paymentMethod}
                </span>
              </td>
              <td className="px-6 py-4 text-right font-bold text-slate-800">
                Rp {tx.gmv.toLocaleString()}
              </td>
              <td className="px-6 py-4 text-center">
                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-[10px] font-black uppercase border border-emerald-100">
                  {tx.statusPayment}
                </span>
              </td>
            </tr>
          ))}
          {transactions.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-10 text-center text-slate-400 italic">
                No transactions recorded today.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);