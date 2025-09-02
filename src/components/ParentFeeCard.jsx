import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ParentFeeCard = () => {
  const studentId = localStorage.getItem('studentId');

  const [feeDetails, setFeeDetails] = useState(null);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem('token');
      const paymentAmount = parseInt(amount);

      if (!paymentAmount || paymentAmount <= 0 || paymentAmount > feeDetails.balance) {
        alert('Please enter a valid amount less than or equal to the remaining balance.');
        return;
      }

      const response = await axios.post('http://localhost:5000/api/payment/create-order', {
        amount: paymentAmount,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const { id: order_id } = response.data;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: paymentAmount * 100,
        currency: 'INR',
        name: 'Campus Connect',
        description: 'Fee Payment',
        order_id,
        handler: async function (response) {
          const result = await axios.post('http://localhost:5000/api/payment/verify-payment', {
            ...response,
            amount: paymentAmount,
            studentId,
          }, {
            headers: { Authorization: `Bearer ${token}` },
          });

          alert(result.data.message);
          window.location.reload();
        },
        prefill: {
          name: 'Test User',
          email: 'testuser@gmail.com',
        },
        theme: {
          color: '#4f46e5',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Payment initiation failed', err);
      alert('Payment initiation failed');
    }
  };

  useEffect(() => {
    const fetchFeeDetails = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5000/api/payment/fee/${studentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeeDetails(response.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load fee details');
      } finally {
        setLoading(false);
      }
    };

    fetchFeeDetails();
  }, [studentId]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center text-red-500 mt-10">{error}</div>;

  const { totalFee, amountPaid, balance, status } = feeDetails;
  const percentPaid = Math.min(100, Math.round((amountPaid / totalFee) * 100));

  return (
    <div className="flex justify-center items-start min-h-[80vh] bg-gradient-to-br from-indigo-50 to-green-50 px-4 py-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-4xl border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">Fee Summary</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 text-lg">
            <p><strong>Total Fee:</strong> ₹{totalFee}</p>
            <p><strong>Amount Paid:</strong> ₹{amountPaid}</p>
            <p><strong>Balance:</strong> ₹{balance}</p>
            <p>
              <strong>Status:</strong>{' '}
              <span className={`font-semibold ${status === 'paid' ? 'text-green-600' : status === 'partial' ? 'text-yellow-600' : 'text-red-600'}`}>
                {status.toUpperCase()}
              </span>
            </p>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Payment Progress</label>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-indigo-600 h-4 transition-all duration-300 ease-in-out"
                  style={{ width: `${percentPaid}%` }}
                ></div>
              </div>
              <p className="text-right text-sm mt-1 text-gray-500">{percentPaid}% Paid</p>
            </div>
          </div>

          {status !== 'paid' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Enter Installment Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <button
                onClick={handlePayment}
                className="w-full py-3 text-white text-lg font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
              >
                Pay Now
              </button>
            </div>
          )}

          {status === 'paid' && (
            <div className="flex flex-col justify-center items-center text-green-600 font-semibold text-xl">
              ✅ All payments completed!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ParentFeeCard;
