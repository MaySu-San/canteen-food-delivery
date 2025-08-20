// CHECKOUT PAGE DATA
const CheckoutPage = () => {
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', phone: '',
        email: '', address: '', city: '',
        zipCode: '', paymentMethod: ''
    });

    const payload = {
        ...formData,
        subtotal,
        tax,
        total: Number((subtotal + tax).toFixed(2)),
        items: cartItems.map(({ item, quantity }) => ({
            name: item.name,
            price: item.price,
            quantity,
            imageUrl: item.imageUrl || ''
        }))
    };

    return (
        {/* Personal Info Section */ }

    )

}



// DUMMY DATA FOR MYORDERPAGE

const formattedOrders = response.data.map(order => ({
    ...order,
    items: order.items?.map(entry => ({
        _id: entry._id,
        item: {
            ...entry.item,
            imageUrl: entry.item.imageUrl,   // <-- CORRECT: pull from entry.item
        },
        quantity: entry.quantity
    })) || [],
    createdAt: new Date(order.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }),
    paymentStatus: order.paymentStatus?.toLowerCase() || 'pending'
}));

const statusStyles = {
    processing: {
        color: 'text-yellow-400',
        bg: 'bg-yellow-900/20',
        icon: <FiClock className="text-lg" />,
        label: 'Processing'
    },
    outForDelivery: {
        color: 'text-blue-400',
        bg: 'bg-blue-900/20',
        icon: <FiTruck className="text-lg" />,
        label: 'Out for Delivery'
    },
    delivered: {
        color: 'text-amber-400',
        bg: 'bg-amber-900/20',
        icon: <FiCheckCircle className="text-lg" />,
        label: 'Delivered'
    },
    pending: {
        color: 'text-yellow-400',
        bg: 'bg-yellow-900/20',
        icon: <FiClock className="text-lg" />,
        label: 'Payment Pending'
    },
    succeeded: {
        color: 'text-amber-400',
        bg: 'bg-amber-900/20',
        icon: <FiCheckCircle className="text-lg" />,
        label: 'Completed'
    }
};



<tr>
    <th className="p-4 text-left text-yellow-400">Order ID</th>
    <th className="p-4 text-left text-yellow-400">Customer</th>
    <th className="p-4 text-left text-yellow-400">Address</th>
    <th className="p-4 text-left text-yellow-400">Items</th>
    <th className="p-4 text-left text-yellow-400">Total Items</th>
    <th className="p-4 text-left text-yellow-400">Price</th>
    <th className="p-4 text-left text-yellow-400">Payment</th>
    <th className="p-4 text-left text-yellow-400">Status</th>
</tr>


    orders.map((order) => {
        const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = order.total ?? order.items.reduce(
            (sum, item) => sum + (item.item.price * item.quantity),
            0
        );
        const paymentMethod = getPaymentMethodDetails(order.paymentMethod);
        const status = statusStyles[order.status] || statusStyles.processing;
        const paymentStatus = statusStyles[order.paymentStatus] || statusStyles.pending;})