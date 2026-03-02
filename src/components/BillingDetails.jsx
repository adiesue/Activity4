import './BillingDetails.css'

function BillingDetails({ data }) {
    const { productName, quantity, unitPrice, total } = data

    return (
        <div className="billing-details card animate-in">
            <h2>🧾 Billing Details</h2>

            <div className="billing-table">
                <div className="billing-row">
                    <span className="billing-label">Product Name</span>
                    <span className="billing-value">{productName}</span>
                </div>
                <div className="billing-row">
                    <span className="billing-label">Quantity</span>
                    <span className="billing-value">{quantity}</span>
                </div>
                <div className="billing-row">
                    <span className="billing-label">Unit Price</span>
                    <span className="billing-value">₱{unitPrice.toFixed(2)}</span>
                </div>
                <div className="billing-row billing-total">
                    <span className="billing-label">Total Amount</span>
                    <span className="billing-value total-amount">
                        ₱{total.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default BillingDetails
