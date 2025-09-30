import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";
import "./addpayment.css";

function AddPayment() {
  const { projectId, vendorId, vendorName } = useParams();
  const navigate = useNavigate();
  const token = JSON.parse(
    localStorage.getItem("employeROyalmadeLogin")
  )?.token;

  // States
  const [showAddPaymentForm, setShowAddPaymentForm] = useState(false);
  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingPayment, setEditingPayment] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    payDate: new Date().toISOString().split("T")[0], // Today's date
    amount: "",
    remark: "",
    paymentStatus: "CASH",
  });

  // Fetch payments on component mount
  useEffect(() => {
    fetchPayments();
  }, [vendorId, projectId]);

  // Fetch all payments
  const fetchPayments = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${BASE_URL}/show-All-payment?vendorId=${vendorId}&projectId=${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setPayments(response.data);
      console.log("Payments fetched:", response.data);
    } catch (error) {
      console.error("Error fetching payments:", error);
      alert("Error fetching payments. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission (Add Payment)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        payDate: formData.payDate,
        amount: parseFloat(formData.amount),
        remark: formData.remark,
        paymentStatus: formData.paymentStatus,
        vendorId: parseInt(vendorId),
        projectId: parseInt(projectId),
      };

      console.log("Add Payment Payload:", payload);

      const response = await axios.post(
        `${BASE_URL}/add-material-payment`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200 || response.status === 201) {
        alert("Payment added successfully!");
        setShowAddPaymentForm(false);

        setFormData({
          payDate: new Date().toISOString().split("T")[0],
          amount: "",
          remark: "",
          paymentStatus: "CASH",
        });

        await fetchPayments();
      }
    } catch (error) {
      console.error("Error adding payment:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";

      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;

        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else {
        errorMessage =
          error.message || "An unexpected error occurred. Please try again.";
      }

      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle edit payment
  const handleEditPayment = (payment) => {
    setEditingPayment(payment);
    setFormData({
      payDate: payment.payDate,
      amount: payment.amount.toString(),
      remark: payment.remark || "",
      paymentStatus: payment.paymentStatus,
    });
    setShowEditForm(true);
    setShowAddPaymentForm(false);
  };

  // Handle update payment
  const handleUpdatePayment = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const payload = {
        payDate: formData.payDate,
        amount: parseFloat(formData.amount),
        remark: formData.remark,
        paymentStatus: formData.paymentStatus,
        // vendorId: parseInt(vendorId),
        // projectId: parseInt(projectId),
      };

      console.log("Update Payment Payload:", payload);

      // You'll need to adjust this endpoint based on your backend structure
      const response = await axios.put(
        `${BASE_URL}/update-payment/${editingPayment.id}`, // Replace 14 with dynamic material ID
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        alert("Payment updated successfully!");
        setShowEditForm(false);
        setEditingPayment(null);
        // Reset form
        setFormData({
          payDate: new Date().toISOString().split("T")[0],
          amount: "",
          remark: "",
          paymentStatus: "CASH",
        });
        // Refresh payments list
        await fetchPayments();
      }
    } catch (error) {
      console.error("Error updating payment:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";

      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;

        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else {
        errorMessage =
          error.message || "An unexpected error occurred. Please try again.";
      }

      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle delete payment
  const handleDeletePayment = async (paymentId) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.delete(
        `${BASE_URL}/delete-payment/${paymentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 202 || response.status === 204) {
        alert("Payment deleted successfully!");
        await fetchPayments();
      }
    } catch (error) {
      console.error("Error deleting payment:", error);
      let errorMessage = "An unexpected error occurred. Please try again.";

      if (error.response) {
        const status = error.response.status;
        const responseData = error.response.data;

        if (typeof responseData === "string") {
          errorMessage = responseData;
        } else if (responseData && typeof responseData === "object") {
          errorMessage =
            responseData.message ||
            responseData.error ||
            `Server error: ${status}`;
        } else {
          errorMessage = `Server error: ${status}`;
        }
      } else if (error.request) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else {
        errorMessage =
          error.message || "An unexpected error occurred. Please try again.";
      }

      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle print
  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    const filteredData = payments.filter(
      (payment) =>
        payment.remark?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.paymentStatus
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        new Date(payment.payDate).toLocaleDateString().includes(searchTerm)
    );

    const totalAmount = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Payment Report - ${vendorName}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 20px;
              color: #333;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #333;
              padding-bottom: 10px;
            }
            .header h1 {
              margin: 0;
              color: #2c3e50;
            }
            .header p {
              margin: 5px 0 0 0;
              font-size: 16px;
            }
            .table-container {
              margin: 20px 0;
              overflow-x: auto;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th, td {
              border: 1px solid #ddd;
              padding: 12px;
              text-align: left;
            }
            th {
              background-color: #f2f2f2;
              font-weight: bold;
              text-transform: uppercase;
              font-size: 12px;
              color: #333;
            }
            tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            .amount {
              font-weight: bold;
              color: #27ae60;
            }
            .payment-method {
              font-weight: 500;
              text-transform: uppercase;
              font-size: 12px;
            }
            .summary {
              margin-top: 30px;
              padding: 20px;
              background-color: #f8f9fa;
              border-left: 4px solid #27ae60;
            }
            .summary h3 {
              margin: 0 0 15px 0;
              color: #2c3e50;
            }
            .summary-item {
              display: flex;
              justify-content: space-between;
              margin: 10px 0;
              font-size: 16px;
            }
            .summary-total {
              font-weight: bold;
              font-size: 18px;
              color: #27ae60;
              border-top: 2px solid #ddd;
              padding-top: 10px;
            }
            .print-date {
              text-align: right;
              margin-top: 20px;
              font-size: 12px;
              color: #666;
            }
            @media print {
              body {
                margin: 0;
                padding: 10px;
              }
              .no-print {
                display: none !important;
              }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Payment Report</h1>
            <p>Vendor: <strong>${vendorName}</strong></p>
            
            <p>Generated on: ${new Date().toLocaleDateString("en-GB")}</p>
          </div>

          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment Method</th>
                  <th>Remark</th>
               
                </tr>
              </thead>
              <tbody>
                ${filteredData
                  .map(
                    (payment, index) => `
                  <tr>
                    <td>${new Date(payment.payDate).toLocaleDateString(
                      "en-GB"
                    )}</td>
                    <td class="amount">₹${formatNumber(payment.amount)}</td>
                    <td class="payment-method">${payment.paymentStatus}</td>
                    <td>${payment.resmark || "-"}</td>
                   
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="summary">
            <h3>Payment Summary</h3>
            <div class="summary-item">
              <span>Total Payments:</span>
              <span>${filteredData.length}</span>
            </div>
            <div class="summary-item summary-total">
              <span>Total Amount:</span>
              <span>₹${formatNumber(totalAmount)}</span>
            </div>
          </div>

          <div class="print-date">
            Printed on: ${new Date().toLocaleString("en-GB")}
          </div>

          <script>
            window.onload = function() { window.print(); window.close(); }
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  const filteredPayments = payments.filter(
    (payment) =>
      payment.remark?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.paymentStatus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      new Date(payment.payDate).toLocaleDateString().includes(searchTerm)
  );

  // Format number with commas
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-GB");
  };

  return (
    <div className="addpayment-container">
      <div className="addpayment-header">
        <h2 className="addpayment-title">Payments for {vendorName}</h2>
        <div className="addpayment-header-actions">
          <div className="addpayment-search">
            <input
              type="search"
              placeholder="Search payments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="addpayment-search-input"
            />
          </div>
          <button
            onClick={() => setShowAddPaymentForm(!showAddPaymentForm)}
            className="addpayment-add-button"
            disabled={isLoading}
          >
            {showAddPaymentForm ? "Cancel" : "Add Payment"}
          </button>
          <button
            onClick={handlePrint}
            className="addpayment-print-button"
            disabled={isLoading || filteredPayments.length === 0}
            title="Print Payment Report"
          >
            🖨️ Print Report
          </button>
        </div>
      </div>

      {/* Add Payment Form */}
      {showAddPaymentForm && (
        <div className="addpayment-form-container">
          <h3 className="addpayment-form-title">Add New Payment</h3>
          <form onSubmit={handleSubmit} className="addpayment-form">
            <div className="addpayment-form-row">
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Payment Date *</label>
                <input
                  type="date"
                  name="payDate"
                  value={formData.payDate}
                  onChange={handleInputChange}
                  className="addpayment-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Amount (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="Enter amount"
                  className="addpayment-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="addpayment-form-row">
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">
                  Payment Method *
                </label>
                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleInputChange}
                  className="addpayment-form-select"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select Payment Method</option>
                  <option value="CASH">Cash</option>
                  <option value="CHEQUE">Cheque</option>
                  <option value="UPI">UPI</option>
                  <option value="RTGS">RTGS</option>
                  <option value="NEFT">NEFT</option>
                </select>
              </div>
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Remark</label>
                <input
                  type="text"
                  name="remark"
                  value={formData.remark}
                  onChange={handleInputChange}
                  placeholder="Enter remark (optional)"
                  className="addpayment-form-input"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="addpayment-form-actions">
              <button
                type="button"
                onClick={() => setShowAddPaymentForm(false)}
                className="addpayment-cancel-button"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="addpayment-submit-button"
                disabled={
                  isLoading || !formData.amount || !formData.paymentStatus
                }
              >
                {isLoading ? "Adding..." : "Add Payment"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Payment Form */}
      {showEditForm && editingPayment && (
        <div className="addpayment-form-container">
          <h3 className="addpayment-form-title">Edit Payment</h3>
          <form onSubmit={handleUpdatePayment} className="addpayment-form">
            <div className="addpayment-form-row">
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Payment Date *</label>
                <input
                  type="date"
                  name="payDate"
                  value={formData.payDate}
                  onChange={handleInputChange}
                  className="addpayment-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Amount (₹) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="Enter amount"
                  className="addpayment-form-input"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="addpayment-form-row">
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">
                  Payment Method *
                </label>
                <select
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleInputChange}
                  className="addpayment-form-select"
                  required
                  disabled={isLoading}
                >
                  <option value="">Select Payment Method</option>
                  <option value="CASH">Cash</option>
                  <option value="CHEQUE">Cheque</option>
                  <option value="UPI">UPI</option>
                  <option value="RTGS">RTGS</option>
                  <option value="NEFT">NEFT</option>
                </select>
              </div>
              <div className="addpayment-form-group">
                <label className="addpayment-form-label">Remark</label>
                <input
                  type="text"
                  name="remark"
                  value={formData.remark}
                  onChange={handleInputChange}
                  placeholder="Enter remark (optional)"
                  className="addpayment-form-input"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="addpayment-form-actions">
              <button
                type="button"
                onClick={() => {
                  setShowEditForm(false);
                  setEditingPayment(null);
                  setFormData({
                    payDate: new Date().toISOString().split("T")[0],
                    amount: "",
                    remark: "",
                    paymentStatus: "CASH",
                  });
                }}
                className="addpayment-cancel-button"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="addpayment-submit-button"
                disabled={
                  isLoading || !formData.amount || !formData.paymentStatus
                }
              >
                {isLoading ? "Updating..." : "Update Payment"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Payments Table */}
      <div className="addpayment-table-container">
        <h3 className="addpayment-table-title">Payment History</h3>
        {isLoading ? (
          <div className="addpayment-loading">Loading payments...</div>
        ) : filteredPayments.length > 0 ? (
          <div className="addpayment-table-wrapper">
            <table className="addpayment-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment Method</th>
                  <th>Remark</th>
                  <th>Total Paid</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment, index) => (
                  <tr key={payment.id || index}>
                    <td>{formatDate(payment.payDate)}</td>
                    <td>₹{formatNumber(payment.amount)}</td>
                    <td>
                      <span
                        className={`addpayment-status-${payment.paymentStatus.toLowerCase()}`}
                      >
                        {payment.paymentStatus}
                      </span>
                    </td>
                    <td>{payment.remark || "-"}</td>
                    <td>
                      ₹
                      {formatNumber(
                        payments.reduce((sum, p) => sum + (p.amount || 0), 0)
                      )}
                    </td>
                    <td className="addpayment-actions">
                      <button
                        onClick={() => handleEditPayment(payment)}
                        className="addpayment-edit-button"
                        disabled={isLoading}
                        title="Edit Payment"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeletePayment(payment.id)}
                        className="addpayment-delete-button"
                        disabled={isLoading}
                        title="Delete Payment"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="addpayment-no-data">
            No payments found.{" "}
            <button
              onClick={() => setShowAddPaymentForm(true)}
              className="addpayment-add-link"
            >
              Add your first payment
            </button>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="addpayment-summary">
        <div className="addpayment-summary-card">
          <h4>Total Payments</h4>
          <p className="addpayment-summary-value">
            ₹
            {formatNumber(
              payments.reduce((sum, p) => sum + (p.amount || 0), 0)
            )}
          </p>
        </div>
        <div className="addpayment-summary-card">
          <h4>Total Payments Count</h4>
          <p className="addpayment-summary-value">{payments.length}</p>
        </div>
      </div>
    </div>
  );
}

export default AddPayment;
