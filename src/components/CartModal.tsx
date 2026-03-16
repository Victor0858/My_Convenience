import { X, Minus, Plus, ShoppingBag, Truck, Store, CreditCard, Smartphone, Banknote } from 'lucide-react';
import { CartItem, ShippingMethod, PaymentMethod } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  shippingMethod: ShippingMethod;
  setShippingMethod: (method: ShippingMethod) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  onCheckout: () => void;
}

export function CartModal({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  shippingMethod,
  setShippingMethod,
  paymentMethod,
  setPaymentMethod,
  onCheckout,
}: CartModalProps) {
  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = shippingMethod === 'home_delivery' ? 100 : 60;
  const finalTotal = totalAmount > 0 ? totalAmount + shippingFee : 0;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-full">
              <ShoppingBag className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">購物車清單</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-gray-500 text-lg">購物車還是空的喔！</p>
              <button 
                onClick={onClose}
                className="mt-4 text-emerald-600 font-medium hover:text-emerald-700"
              >
                去逛逛商品 &rarr;
              </button>
            </div>
          ) : (
            <>
              {/* Items List */}
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg bg-gray-50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                      <p className="text-emerald-600 font-medium mt-1">NT$ {item.price}</p>
                    </div>
                    
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                      <button
                        onClick={() => item.quantity > 1 ? onUpdateQuantity(item.id, item.quantity - 1) : onRemoveItem(item.id)}
                        className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-white rounded-md transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium text-gray-900">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-white rounded-md transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping & Payment Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                {/* Shipping */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gray-400" />
                    運送方式
                  </h3>
                  <div className="space-y-2">
                    <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${shippingMethod === 'home_delivery' ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500' : 'border-gray-200 hover:border-emerald-200 hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="shipping"
                        value="home_delivery"
                        checked={shippingMethod === 'home_delivery'}
                        onChange={() => setShippingMethod('home_delivery')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <div className="ml-3 flex-1 flex justify-between items-center">
                        <span className="font-medium text-gray-900">宅配到府</span>
                        <span className="text-sm text-gray-500">NT$ 100</span>
                      </div>
                    </label>
                    <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${shippingMethod === 'store_pickup' ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500' : 'border-gray-200 hover:border-emerald-200 hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="shipping"
                        value="store_pickup"
                        checked={shippingMethod === 'store_pickup'}
                        onChange={() => setShippingMethod('store_pickup')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <div className="ml-3 flex-1 flex justify-between items-center">
                        <span className="font-medium text-gray-900 flex items-center gap-1">
                          <Store className="w-4 h-4 text-gray-400" />
                          超商自取
                        </span>
                        <span className="text-sm text-gray-500">NT$ 60</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Payment */}
                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-400" />
                    付款方式
                  </h3>
                  <div className="space-y-2">
                    <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'electronic' ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500' : 'border-gray-200 hover:border-emerald-200 hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="electronic"
                        checked={paymentMethod === 'electronic'}
                        onChange={() => setPaymentMethod('electronic')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="ml-3 font-medium text-gray-900 flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-gray-400" />
                        電子支付
                      </span>
                    </label>
                    <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'credit_card' ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500' : 'border-gray-200 hover:border-emerald-200 hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="credit_card"
                        checked={paymentMethod === 'credit_card'}
                        onChange={() => setPaymentMethod('credit_card')}
                        className="text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className="ml-3 font-medium text-gray-900 flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        線上刷卡
                      </span>
                    </label>
                    {shippingMethod === 'store_pickup' && (
                      <label className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'store_payment' ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500' : 'border-gray-200 hover:border-emerald-200 hover:bg-gray-50'}`}>
                        <input
                          type="radio"
                          name="payment"
                          value="store_payment"
                          checked={paymentMethod === 'store_payment'}
                          onChange={() => setPaymentMethod('store_payment')}
                          className="text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="ml-3 font-medium text-gray-900 flex items-center gap-2">
                          <Banknote className="w-4 h-4 text-gray-400" />
                          超商付款取貨
                        </span>
                      </label>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 p-6 bg-gray-50/80 mt-auto">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>商品小計</span>
                <span className="font-medium text-gray-900">NT$ {totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>運費</span>
                <span className="font-medium text-gray-900">NT$ {shippingFee}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <span className="text-lg font-bold text-gray-900">總計</span>
                <span className="text-2xl font-bold text-emerald-600">NT$ {finalTotal}</span>
              </div>
            </div>
            
            <button
              onClick={onCheckout}
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 active:scale-[0.98]"
            >
              確認結帳
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
