import Select from '../ui/Select';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { button, card, ghost, input, naira, when } from '../../lib/ui';

export default function PayoutPanel() {
  const [money, setMoney] = useState(null);
  const [history, setHistory] = useState([]);
  const [bank, setBank] = useState({ bank_name: '', account_number: '', account_name: '' });
  const [amount, setAmount] = useState('');
  const [banks, setBanks] = useState([]);
  const load = useCallback(() => {
    api.get('/orders/seller-earnings').then((r) => setMoney(r.data)).catch(() => {});
    api.get('/orders/banks').then((r) => setBanks(r.data)).catch(() => {});
    api.get('/orders/payout-history').then((r) => setHistory(r.data)).catch(() => {});
  }, []);
  useEffect(() => { load(); }, [load]);

  const send = async (request) => {
    try { const { data } = await request(); toast.success(data.message || 'Saved'); load(); }
    catch (error) { toast.error(getErrorMessage(error)); }
  };
  if (!money) return null;
  return (
    <section className={`${card} my-4 space-y-4 dark:text-gray-100`} aria-label="Payouts">
      <div className="grid grid-cols-2 gap-3">
        <p>Available<br /><strong className="text-xl">{naira(money.available_balance)}</strong></p>
        <p>Held until buyer confirms<br /><strong className="text-xl">{naira(money.held_balance)}</strong></p>
      </div>
      <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); send(() => api.put('/orders/bank-details', bank)); }}>
        <p className="text-sm">{money.bank_details ? `Paying to ${money.bank_details.bank_name} ${money.bank_details.account_number}` : 'Add your bank account to withdraw.'}</p>
        {banks.length > 0 ? (
          <Select className={input} required aria-label="Bank" value={bank.bank_code || ''}
            onChange={(e) => setBank({ ...bank, bank_code: e.target.value, bank_name: banks.find((x) => x.code === e.target.value)?.name || '' })}>
            <option value="">Choose your bank</option>{banks.map((x) => <option key={`${x.code}-${x.name}`} value={x.code}>{x.name}</option>)}
          </Select>
        ) : <input className={input} placeholder="Bank name" aria-label="Bank name" required value={bank.bank_name} onChange={(e) => setBank({ ...bank, bank_name: e.target.value })} />}
        <input className={input} placeholder="Account number (10 digits)" aria-label="Account number" required inputMode="numeric" pattern="\d{10}" value={bank.account_number} onChange={(e) => setBank({ ...bank, account_number: e.target.value })} />
        <input className={input} placeholder="Account name (checked with the bank)" aria-label="Account name" required value={bank.account_name} onChange={(e) => setBank({ ...bank, account_name: e.target.value })} />
        <button className={ghost}>Save bank account</button>{' '}
        <button type="button" className={ghost} onClick={() => send(() => api.post('/users/me/verify-seller'))}>Request seller verification</button>
      </form>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); send(() => api.post('/orders/request-payout', { amount: Math.round(Number(amount) * 100) })); setAmount(''); }}>
        <input type="number" min="1000" step="0.01" className={input} placeholder="Amount in ₦" aria-label="Payout amount in naira" required value={amount} onChange={(e) => setAmount(e.target.value)} />
        <button className={button} disabled={!money.bank_details}>Withdraw</button>
      </form>
      {history.length > 0 && <ul className="text-sm space-y-1">{history.map((p) => <li key={p.id}>{when(p.created_at)}: {naira(p.amount)} ({p.status})</li>)}</ul>}
    </section>
  );
}
